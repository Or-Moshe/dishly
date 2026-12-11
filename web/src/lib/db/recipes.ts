import type { RecipePageData } from '@/types';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { parseQuery } from '@/lib/search';
import { toComment, toCookedIt, toCreator, toRecipe } from './mappers';
import { RECIPE_SELECT, type CommentRow, type CookedItRow, type RecipeRow } from './rows';
import { demoRecipePage } from './demo';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** A recipe with its creator, comments and "I cooked it" responses, or null if it doesn't exist. */
export async function getRecipePage(id: string): Promise<RecipePageData | null> {
  if (!isSupabaseConfigured) return demoRecipePage(id);
  if (!UUID.test(id)) return null;

  const supabase = await createSupabaseServerClient();
  const [recipeRes, commentsRes, cookedRes] = await Promise.all([
    supabase.from('recipes').select(RECIPE_SELECT).eq('id', id).maybeSingle(),
    supabase.from('comments').select('id, body, profile:profiles(display_name)')
      .eq('recipe_id', id).is('parent_id', null).order('created_at').limit(200),
    supabase.from('cooked_it').select('id, rating, note, cover_color, profile:profiles(display_name)')
      .eq('recipe_id', id).order('created_at', { ascending: false }).limit(30),
  ]);
  if (recipeRes.error) throw recipeRes.error;
  if (commentsRes.error) throw commentsRes.error;
  if (cookedRes.error) throw cookedRes.error;

  const row = recipeRes.data as unknown as RecipeRow | null;
  if (!row || !row.profile) return null;
  return {
    recipe: toRecipe(row),
    creator: toCreator(row.profile),
    comments: (commentsRes.data as unknown as CommentRow[]).map(toComment),
    cookedIt: (cookedRes.data as unknown as CookedItRow[]).map(toCookedIt),
  };
}

/**
 * Searches recipes in Postgres and returns matching ids, best first.
 * Known words ("סלט", "פרווה", "שבת") become filters, as in the demo search;
 * otherwise the text goes to full-text search. Returns null without Supabase
 * (the search page then searches the demo data in the browser).
 */
export async function searchRecipeIds(query: string): Promise<string[] | null> {
  if (!isSupabaseConfigured) return null;
  const q = query.trim();
  if (!q) return [];

  const filters = parseQuery(q);
  const tags = filters.filter((f) => f.kind === 'tag').map((f) => f.value);
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.rpc('search_recipes', {
    q: filters.length ? null : q,
    p_dish: filters.find((f) => f.kind === 'dish')?.value ?? null,
    p_kashrut: filters.find((f) => f.kind === 'kashrut')?.value ?? null,
    p_tags: tags.length ? tags : null,
    p_limit: 50,
  }).select('id');
  if (error) {
    console.error('[dishly] Search failed:', error);
    return null;
  }
  return (data as { id: string }[]).map((r) => r.id);
}
