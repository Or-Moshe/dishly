-- Removes all demo content before public launch.
-- Deleting the demo profiles cascades to their recipes, media, comments,
-- "I cooked it" responses, stories and follows, including real users'
-- comments, likes and saves on demo recipes. Categories are kept.
begin;
delete from public.profiles where is_demo;
-- Anything marked demo that belongs to a real profile:
delete from public.recipes where is_demo;
delete from public.comments where is_demo;
delete from public.cooked_it where is_demo;
delete from public.stories where is_demo;
commit;
