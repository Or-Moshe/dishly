'use client';

import Link from 'next/link';
import type { Recipe } from '@/types';
import { useCatalog } from '@/state/CatalogProvider';
import styles from './RecipeTile.module.css';

/** Compact recipe card for grids (saved page, desktop search results). */
export function RecipeTile({ recipe, showMeta = false }: { recipe: Recipe; showMeta?: boolean }) {
  const creator = useCatalog().getCreator(recipe.creatorId);
  return (
    <Link href={`/recipe/${recipe.id}`} className={styles.tile}>
      <span className={styles.image} style={{ background: recipe.color }} />
      <span className={styles.body}>
        <span className={styles.title}>{recipe.title}</span>
        <span className={styles.meta}>
          {showMeta ? `${creator.name} · ${recipe.kashrut} · ${recipe.time}` : creator.name}
        </span>
      </span>
    </Link>
  );
}
