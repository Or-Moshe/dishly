import type { Category, Recipe } from '@/types';

export function matchesCategory(recipe: Recipe, category: Category): boolean {
  if (category.dish && recipe.dish !== category.dish) return false;
  if (category.kashrut && recipe.kashrut !== category.kashrut) return false;
  if (category.tag && !recipe.tags.includes(category.tag)) return false;
  return true;
}
