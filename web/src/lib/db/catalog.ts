import { cache } from 'react';
import type { Catalog, Creator } from '@/types';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { toCategory, toCreator, toRecipe, toStory } from './mappers';
import { RECIPE_SELECT, STORY_SELECT, type CategoryRow, type ProfileRow, type RecipeRow, type StoryRow } from './rows';
import { demoCatalog } from './demo';

/** How many recent recipes the feed loads. Paging comes later. */
const FEED_LIMIT = 100;

/**
 * Loads the feed catalog: recipes, their creators, active stories and categories.
 * Reads from Supabase when it's configured, otherwise returns the demo data.
 * Cached per request, so the layout and pages can all call it.
 */
export const getCatalog = cache(async (): Promise<Catalog> => {
  if (!isSupabaseConfigured) return demoCatalog();
  try {
    return await loadFromSupabase();
  } catch (error) {
    console.error('[dishly] Could not load from Supabase, showing demo data instead:', error);
    return demoCatalog();
  }
});

async function loadFromSupabase(): Promise<Catalog> {
  const supabase = await createSupabaseServerClient();
  const [recipesRes, storiesRes, categoriesRes] = await Promise.all([
    supabase.from('recipes').select(RECIPE_SELECT).eq('status', 'published')
      .order('created_at', { ascending: false }).limit(FEED_LIMIT),
    supabase.from('stories').select(STORY_SELECT).order('created_at', { ascending: false }).limit(30),
    supabase.from('categories').select('id, label, dish, kashrut, tag').order('sort_order'),
  ]);
  if (recipesRes.error) throw recipesRes.error;
  if (storiesRes.error) throw storiesRes.error;
  if (categoriesRes.error) throw categoriesRes.error;

  const recipeRows = recipesRes.data as unknown as RecipeRow[];
  const storyRows = storiesRes.data as unknown as StoryRow[];

  const creators = new Map<string, Creator>();
  const addCreator = (p: ProfileRow | null) => {
    if (p && !creators.has(p.id)) creators.set(p.id, toCreator(p));
  };
  recipeRows.forEach((r) => addCreator(r.profile));
  storyRows.forEach((s) => addCreator(s.profile));

  return {
    source: 'supabase',
    recipes: recipeRows.map(toRecipe),
    creators: [...creators.values()],
    stories: storyRows.map(toStory),
    categories: (categoriesRes.data as CategoryRow[]).map(toCategory),
    initialSaved: [],
    initialFollowing: [],
  };
}
