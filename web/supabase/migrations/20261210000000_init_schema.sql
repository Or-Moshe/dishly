-- Dishly: initial schema.
-- Tables: profiles, categories, recipes (+ media), comments, "I cooked it" responses,
-- likes, saves (+ collections), follows, stories.
-- Every content table has is_demo so seeded demo content can be removed before launch
-- (see supabase/remove-demo.sql).

-- ---------------------------------------------------------------------------
-- Enums (values match the TypeScript types in src/types)
-- ---------------------------------------------------------------------------
create type public.kashrut as enum ('חלבי', 'בשרי', 'פרווה');
create type public.dish_type as enum ('סלט', 'עיקרית', 'קינוח');
create type public.difficulty as enum ('קל', 'בינוני', 'קשה');
create type public.media_kind as enum ('photo', 'video');
create type public.recipe_status as enum ('draft', 'published');

-- ---------------------------------------------------------------------------
-- Profiles
-- A profile belongs to a signed-in user (user_id). Demo creators have no user.
-- ---------------------------------------------------------------------------
create table public.profiles (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid unique references auth.users (id) on delete cascade,
  handle        text not null unique check (handle ~ '^[a-z0-9_.]{3,30}$'),
  display_name  text not null check (char_length(display_name) between 1 and 60),
  bio           text check (char_length(bio) <= 300),
  avatar_url    text,
  avatar_color  text not null default '#C2410C',
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- The profile id of the signed-in user (null when signed out).
create function public.current_profile_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from public.profiles where user_id = auth.uid()
$$;

-- Create a profile automatically when someone signs up.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base text;
begin
  base := lower(regexp_replace(split_part(coalesce(new.email, ''), '@', 1), '[^a-zA-Z0-9_.]', '', 'g'));
  if char_length(base) < 3 then
    base := 'cook';
  end if;
  insert into public.profiles (user_id, handle, display_name)
  values (
    new.id,
    left(base, 20) || '_' || substr(replace(new.id::text, '-', ''), 1, 6),
    left(coalesce(
      nullif(new.raw_user_meta_data ->> 'full_name', ''),
      nullif(new.raw_user_meta_data ->> 'name', ''),
      nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
      'משתמש חדש'
    ), 60)
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Categories: the filter chips on the home feed
-- A category matches recipes by dish type, kashrut and/or tag.
-- ---------------------------------------------------------------------------
create table public.categories (
  id          text primary key,
  label       text not null,
  dish        public.dish_type,
  kashrut     public.kashrut,
  tag         text,
  sort_order  int not null default 0
);

-- ---------------------------------------------------------------------------
-- Recipes
-- ---------------------------------------------------------------------------
create table public.recipes (
  id              uuid primary key default gen_random_uuid(),
  profile_id      uuid not null references public.profiles (id) on delete cascade,
  title           text not null check (char_length(title) between 2 and 120),
  description     text not null default '' check (char_length(description) <= 2000),
  kashrut         public.kashrut not null,
  dish            public.dish_type not null,
  time_label      text not null default '',          -- free text shown to users ("90 דקות", "לילה שלם")
  total_minutes   int check (total_minutes > 0),     -- for future filtering, when known
  difficulty      public.difficulty not null default 'קל',
  base_servings   int not null default 4 check (base_servings between 1 and 100),
  tags            text[] not null default '{}',
  ingredients     jsonb not null default '[]' check (jsonb_typeof(ingredients) = 'array'),  -- [{qty, unit, name}]
  steps           text[] not null default '{}',
  cover_color     text not null default '#C2410C',   -- placeholder until media loads
  status          public.recipe_status not null default 'published',
  likes_count     int not null default 0,
  comments_count  int not null default 0,
  saves_count     int not null default 0,
  cooked_count    int not null default 0,
  search_vector   tsvector,
  is_demo         boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index recipes_feed_idx on public.recipes (status, created_at desc);
create index recipes_profile_idx on public.recipes (profile_id, created_at desc);
create index recipes_tags_idx on public.recipes using gin (tags);
create index recipes_search_idx on public.recipes using gin (search_vector);

-- Photos and videos of a recipe, in display order. Files live in the "media" storage bucket.
create table public.recipe_media (
  id                uuid primary key default gen_random_uuid(),
  recipe_id         uuid not null references public.recipes (id) on delete cascade,
  kind              public.media_kind not null,
  storage_path      text,          -- path inside the "media" bucket
  url               text,          -- external/public URL (e.g. imported media)
  duration_seconds  int check (duration_seconds > 0),
  width             int,
  height            int,
  position          int not null default 0,
  created_at        timestamptz not null default now()
);
create index recipe_media_recipe_idx on public.recipe_media (recipe_id, position);

-- ---------------------------------------------------------------------------
-- Full-text search
-- Postgres has no Hebrew dictionary, so we use the 'simple' configuration
-- (no stemming) with prefix matching. Title and tags weigh most.
-- ---------------------------------------------------------------------------
create function public.recipes_before_write()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('simple', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('simple', array_to_string(new.tags, ' ')), 'A') ||
    setweight(to_tsvector('simple', coalesce(new.description, '')), 'B') ||
    setweight(to_tsvector('simple', coalesce(
      (select string_agg(i ->> 'name', ' ') from jsonb_array_elements(new.ingredients) as i), ''
    )), 'C') ||
    setweight(to_tsvector('simple', array_to_string(new.steps, ' ')), 'D');
  if tg_op = 'UPDATE' then
    new.updated_at := now();
  end if;
  return new;
end;
$$;

create trigger recipes_before_write
  before insert or update of title, description, kashrut, dish, time_label, total_minutes, difficulty,
    base_servings, tags, ingredients, steps, cover_color, status
  on public.recipes
  for each row execute function public.recipes_before_write();

-- Search published recipes by free text and/or structured filters.
-- Every word of q must match (as a prefix) somewhere in the recipe; the whole
-- phrase appearing inside the title also counts.
create function public.search_recipes(
  q          text default null,
  p_dish     public.dish_type default null,
  p_kashrut  public.kashrut default null,
  p_tags     text[] default null,
  p_limit    int default 50
)
returns setof public.recipes
language plpgsql
stable
set search_path = ''
as $$
declare
  cleaned text := btrim(regexp_replace(coalesce(q, ''), '[&|!:*()<>''"\\%_]+', ' ', 'g'));
  tsq tsquery;
begin
  if cleaned <> '' then
    select to_tsquery('simple', string_agg(quote_literal(w) || ':*', ' & '))
      into tsq
      from regexp_split_to_table(cleaned, '\s+') as w
     where w <> '';
  end if;

  return query
    select r.*
      from public.recipes r
     where r.status = 'published'
       and (p_dish is null or r.dish = p_dish)
       and (p_kashrut is null or r.kashrut = p_kashrut)
       and (p_tags is null or r.tags @> p_tags)
       and (tsq is null or r.search_vector @@ tsq or r.title ilike '%' || cleaned || '%')
     order by
       case when tsq is null then 0 else ts_rank(r.search_vector, tsq) end desc,
       r.likes_count desc,
       r.created_at desc
     limit least(greatest(coalesce(p_limit, 50), 1), 100);
end;
$$;

-- ---------------------------------------------------------------------------
-- Comments and "I cooked it" responses
-- ---------------------------------------------------------------------------
create table public.comments (
  id          uuid primary key default gen_random_uuid(),
  recipe_id   uuid not null references public.recipes (id) on delete cascade,
  profile_id  uuid not null references public.profiles (id) on delete cascade,
  parent_id   uuid references public.comments (id) on delete cascade,   -- replies
  body        text not null check (char_length(body) between 1 and 1000),
  is_demo     boolean not null default false,
  created_at  timestamptz not null default now()
);
create index comments_recipe_idx on public.comments (recipe_id, created_at);

create table public.cooked_it (
  id            uuid primary key default gen_random_uuid(),
  recipe_id     uuid not null references public.recipes (id) on delete cascade,
  profile_id    uuid not null references public.profiles (id) on delete cascade,
  rating        smallint not null check (rating between 1 and 5),
  note          text not null default '' check (char_length(note) <= 500),
  photo_path    text,                                   -- path inside the "media" bucket
  cover_color   text not null default '#9A3412',
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (recipe_id, profile_id)
);
create index cooked_it_recipe_idx on public.cooked_it (recipe_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Likes, saves (with optional personal collections) and follows
-- ---------------------------------------------------------------------------
create table public.likes (
  profile_id  uuid not null references public.profiles (id) on delete cascade,
  recipe_id   uuid not null references public.recipes (id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (profile_id, recipe_id)
);

create table public.collections (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references public.profiles (id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 60),
  created_at  timestamptz not null default now(),
  unique (profile_id, name)
);

-- Saved recipes. The saved page groups them by the recipe's dish type;
-- collection_id puts a save in one of the user's own collections too.
create table public.saves (
  profile_id     uuid not null references public.profiles (id) on delete cascade,
  recipe_id      uuid not null references public.recipes (id) on delete cascade,
  collection_id  uuid references public.collections (id) on delete set null,
  created_at     timestamptz not null default now(),
  primary key (profile_id, recipe_id)
);
create index saves_recipe_idx on public.saves (recipe_id);

create table public.follows (
  follower_id   uuid not null references public.profiles (id) on delete cascade,
  following_id  uuid not null references public.profiles (id) on delete cascade,
  created_at    timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);
create index follows_following_idx on public.follows (following_id);

-- ---------------------------------------------------------------------------
-- Stories: short-lived posts, optionally linking to a recipe
-- ---------------------------------------------------------------------------
create table public.stories (
  id            uuid primary key default gen_random_uuid(),
  profile_id    uuid not null references public.profiles (id) on delete cascade,
  recipe_id     uuid references public.recipes (id) on delete set null,
  text          text not null default '' check (char_length(text) <= 300),
  media_kind    public.media_kind,
  media_path    text,                                   -- path inside the "media" bucket
  cover_color   text not null default '#C2410C',
  is_pinned     boolean not null default false,         -- pinned stories stay after they expire
  expires_at    timestamptz not null default now() + interval '24 hours',
  is_demo       boolean not null default false,
  created_at    timestamptz not null default now()
);
create index stories_active_idx on public.stories (expires_at desc);

-- ---------------------------------------------------------------------------
-- Counters on recipes, kept in step by triggers
-- ---------------------------------------------------------------------------
create function public.bump_recipe_counter()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  col text := tg_argv[0];
  rid uuid;
  delta int;
begin
  if tg_op = 'INSERT' then
    rid := new.recipe_id; delta := 1;
  else
    rid := old.recipe_id; delta := -1;
  end if;
  execute format('update public.recipes set %I = greatest(%I + $1, 0) where id = $2', col, col)
    using delta, rid;
  return null;
end;
$$;

create trigger likes_counter after insert or delete on public.likes
  for each row execute function public.bump_recipe_counter('likes_count');
create trigger saves_counter after insert or delete on public.saves
  for each row execute function public.bump_recipe_counter('saves_count');
create trigger comments_counter after insert or delete on public.comments
  for each row execute function public.bump_recipe_counter('comments_count');
create trigger cooked_it_counter after insert or delete on public.cooked_it
  for each row execute function public.bump_recipe_counter('cooked_count');

-- Keep profiles.updated_at fresh.
create function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Column privileges: users can't write counters, owners or demo flags directly
-- ---------------------------------------------------------------------------
revoke insert, update on public.profiles from anon, authenticated;
grant update (handle, display_name, bio, avatar_url, avatar_color) on public.profiles to authenticated;

revoke insert, update on public.recipes from anon, authenticated;
grant insert (profile_id, title, description, kashrut, dish, time_label, total_minutes, difficulty,
              base_servings, tags, ingredients, steps, cover_color, status)
  on public.recipes to authenticated;
grant update (title, description, kashrut, dish, time_label, total_minutes, difficulty,
              base_servings, tags, ingredients, steps, cover_color, status)
  on public.recipes to authenticated;

revoke insert, update, delete on public.categories from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles     enable row level security;
alter table public.categories   enable row level security;
alter table public.recipes      enable row level security;
alter table public.recipe_media enable row level security;
alter table public.comments     enable row level security;
alter table public.cooked_it    enable row level security;
alter table public.likes        enable row level security;
alter table public.collections  enable row level security;
alter table public.saves        enable row level security;
alter table public.follows      enable row level security;
alter table public.stories      enable row level security;

-- Profiles: public; you edit only your own.
create policy "profiles are public" on public.profiles for select using (true);
create policy "edit own profile" on public.profiles for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Categories: public, read-only.
create policy "categories are public" on public.categories for select using (true);

-- Recipes: published ones are public; drafts only for their owner.
create policy "read published or own recipes" on public.recipes for select
  using (status = 'published' or profile_id = public.current_profile_id());
create policy "create own recipes" on public.recipes for insert
  with check (profile_id = public.current_profile_id());
create policy "edit own recipes" on public.recipes for update
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());
create policy "delete own recipes" on public.recipes for delete
  using (profile_id = public.current_profile_id());

-- Recipe media: visible with its recipe; managed by the recipe owner.
create policy "read media of visible recipes" on public.recipe_media for select
  using (exists (select 1 from public.recipes r where r.id = recipe_id));
create policy "manage media of own recipes" on public.recipe_media for all
  using (exists (select 1 from public.recipes r where r.id = recipe_id and r.profile_id = public.current_profile_id()))
  with check (exists (select 1 from public.recipes r where r.id = recipe_id and r.profile_id = public.current_profile_id()));

-- Comments: visible with the recipe; write your own; delete your own or any on your recipe.
create policy "read comments of visible recipes" on public.comments for select
  using (exists (select 1 from public.recipes r where r.id = recipe_id));
create policy "write own comments" on public.comments for insert
  with check (profile_id = public.current_profile_id()
              and exists (select 1 from public.recipes r where r.id = recipe_id));
create policy "edit own comments" on public.comments for update
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());
create policy "delete own comments or on own recipe" on public.comments for delete
  using (profile_id = public.current_profile_id()
         or exists (select 1 from public.recipes r where r.id = recipe_id and r.profile_id = public.current_profile_id()));

-- "I cooked it": same rules as comments.
create policy "read cooked-it of visible recipes" on public.cooked_it for select
  using (exists (select 1 from public.recipes r where r.id = recipe_id));
create policy "write own cooked-it" on public.cooked_it for insert
  with check (profile_id = public.current_profile_id()
              and exists (select 1 from public.recipes r where r.id = recipe_id));
create policy "edit own cooked-it" on public.cooked_it for update
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());
create policy "delete own cooked-it" on public.cooked_it for delete
  using (profile_id = public.current_profile_id());

-- Likes, saves and collections are private to their owner (counts live on recipes).
create policy "own likes" on public.likes for all
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());
create policy "own collections" on public.collections for all
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());
create policy "own saves" on public.saves for all
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id()
              and (collection_id is null or exists (
                select 1 from public.collections c
                 where c.id = collection_id and c.profile_id = public.current_profile_id())));

-- Follows: public graph; you follow/unfollow as yourself.
create policy "follows are public" on public.follows for select using (true);
create policy "follow as yourself" on public.follows for insert
  with check (follower_id = public.current_profile_id());
create policy "unfollow as yourself" on public.follows for delete
  using (follower_id = public.current_profile_id());

-- Stories: active or pinned ones are public; you always see your own.
create policy "read active stories" on public.stories for select
  using (expires_at > now() or is_pinned or profile_id = public.current_profile_id());
create policy "manage own stories" on public.stories for all
  using (profile_id = public.current_profile_id())
  with check (profile_id = public.current_profile_id());

-- ---------------------------------------------------------------------------
-- Storage: one public "media" bucket. Each user uploads under a folder named
-- after their user id, e.g. media/<user id>/recipes/<file>.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "upload own media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "update own media" on storage.objects for update to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
