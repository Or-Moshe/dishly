import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRecipePage } from '@/lib/db/recipes';
import { RecipeView } from '@/components/recipe/RecipeView';

interface Props {
  params: Promise<{ id: string }>;
}

const loadRecipe = cache(getRecipePage);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await loadRecipe((await params).id);
  return { title: data ? `${data.recipe.title} · Dishly` : 'Dishly' };
}

export default async function RecipePage({ params }: Props) {
  const data = await loadRecipe((await params).id);
  if (!data) notFound();
  // key resets servings/checked state when moving between recipes
  return <RecipeView key={data.recipe.id} {...data} />;
}
