import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRecipe, recipes } from '@/data/recipes';
import { RecipeView } from '@/components/recipe/RecipeView';

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return recipes.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const recipe = getRecipe((await params).id);
  return { title: recipe ? `${recipe.title} · Dishly` : 'Dishly' };
}

export default async function RecipePage({ params }: Props) {
  const recipe = getRecipe((await params).id);
  if (!recipe) notFound();
  // key resets servings/checked state when moving between recipes
  return <RecipeView key={recipe.id} recipe={recipe} />;
}
