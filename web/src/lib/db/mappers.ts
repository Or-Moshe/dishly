import type { Category, Comment, CookedItEntry, Creator, Recipe, Story } from '@/types';
import { formatAgo } from '@/lib/format';
import type { CategoryRow, CommentRow, CookedItRow, MediaRow, ProfileRow, RecipeRow, StoryRow } from './rows';

/** Database rows → the app's own types, so components don't know where data comes from. */

export function toCreator(p: ProfileRow): Creator {
  return { id: p.id, name: p.display_name, initial: p.display_name.trim().slice(0, 1) || '?', color: p.avatar_color };
}

/** "1:20" for a video, "5 תמונות" for photos. */
function mediaLabel(media: MediaRow[]): { video: boolean; mediaLength: string } {
  const sorted = [...media].sort((a, b) => a.position - b.position);
  const video = sorted.find((m) => m.kind === 'video');
  if (video) {
    const s = video.duration_seconds ?? 0;
    return { video: true, mediaLength: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` };
  }
  const photos = sorted.length;
  return { video: false, mediaLength: photos === 1 ? 'תמונה אחת' : `${photos} תמונות` };
}

export function toRecipe(r: RecipeRow): Recipe {
  return {
    id: r.id,
    creatorId: r.profile_id,
    title: r.title,
    description: r.description,
    kashrut: r.kashrut,
    dish: r.dish,
    time: r.time_label,
    difficulty: r.difficulty,
    baseServings: r.base_servings,
    ...mediaLabel(r.media ?? []),
    likes: r.likes_count,
    cookedCount: r.cooked_count,
    commentsCount: r.comments_count,
    color: r.cover_color,
    ago: formatAgo(r.created_at),
    tags: r.tags,
    ingredients: r.ingredients,
    steps: r.steps,
    isDemo: r.is_demo,
  };
}

export function toStory(s: StoryRow): Story {
  return { id: s.id, creatorId: s.profile_id, text: s.text, recipeId: s.recipe_id ?? '' };
}

export function toCategory(c: CategoryRow): Category {
  return { id: c.id, label: c.label, dish: c.dish ?? undefined, kashrut: c.kashrut ?? undefined, tag: c.tag ?? undefined };
}

export function toComment(c: CommentRow): Comment {
  return { id: c.id, author: c.profile?.display_name ?? 'משתמש', text: c.body };
}

export function toCookedIt(k: CookedItRow): CookedItEntry {
  return { id: k.id, author: k.profile?.display_name ?? 'משתמש', rating: k.rating, note: k.note, color: k.cover_color };
}
