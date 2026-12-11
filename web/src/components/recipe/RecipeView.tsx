'use client';

import { useState } from 'react';
import type { RecipePageData } from '@/types';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { RecipeHeader } from './RecipeHeader';
import { RecipeStats } from './RecipeStats';
import { RecipeButtons } from './RecipeButtons';
import { IngredientsPanel } from './IngredientsPanel';
import { StepsList } from './StepsList';
import { CookedItSection } from './CookedItSection';
import { CommentsSection } from './CommentsSection';
import { CookMode } from './CookMode';
import styles from './RecipeView.module.css';

/**
 * Full recipe page. Mobile: one column with ingredients above the steps.
 * Desktop: content card + sticky ingredients panel on the side.
 */
export function RecipeView({ recipe, creator, comments, cookedIt }: RecipePageData) {
  const [servings, setServings] = useState(recipe.baseServings);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [cooking, setCooking] = useState(false);

  const ingredients = (
    <IngredientsPanel
      recipe={recipe}
      servings={servings}
      onServingsChange={setServings}
      checked={checked}
      onToggle={(i) => setChecked({ ...checked, [i]: !checked[i] })}
    />
  );

  return (
    <div className={styles.layout} data-wide>
      <article className={styles.main}>
        <MediaPlaceholder className={styles.hero} color={recipe.color} video={recipe.video} />
        <div className={styles.body}>
          <RecipeHeader recipe={recipe} creator={creator} />
          <RecipeStats recipe={recipe} />
          <div className="mobile-only">
            <RecipeButtons recipeId={recipe.id} onCook={() => setCooking(true)} />
            <section className={styles.mobileIngredients}>{ingredients}</section>
          </div>
          <StepsList steps={recipe.steps} />
          <CookedItSection count={recipe.cookedCount} entries={cookedIt} />
          <CommentsSection recipeId={recipe.id} initialComments={comments} />
        </div>
      </article>

      <aside className={`${styles.side} desktop-only`}>
        {ingredients}
        <RecipeButtons recipeId={recipe.id} onCook={() => setCooking(true)} stacked />
      </aside>

      {cooking && <CookMode title={recipe.title} steps={recipe.steps} onClose={() => setCooking(false)} />}
    </div>
  );
}
