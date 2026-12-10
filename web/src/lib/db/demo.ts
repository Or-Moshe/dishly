import type { Catalog, Recipe, RecipePageData } from '@/types';
import { recipes as demoRecipes } from '@/data/recipes';
import { creators } from '@/data/creators';
import { stories } from '@/data/stories';
import { categories } from '@/data/categories';
import { demoComments, demoCookedIt } from '@/data/community';

/** The local demo data, used when Supabase isn't configured (or can't be reached). */

const recipes: Recipe[] = demoRecipes.map((r) => ({ ...r, commentsCount: demoComments.length }));

export function demoCatalog(): Catalog {
  return {
    source: 'demo',
    recipes,
    creators,
    stories,
    categories,
    initialSaved: ['r1', 'r3', 'r4'],
    initialFollowing: ['dana', 'rachel'],
  };
}

export function demoRecipePage(id: string): RecipePageData | null {
  const recipe = recipes.find((r) => r.id === id);
  const creator = recipe && creators.find((c) => c.id === recipe.creatorId);
  if (!recipe || !creator) return null;
  return { recipe, creator, comments: demoComments, cookedIt: demoCookedIt };
}
