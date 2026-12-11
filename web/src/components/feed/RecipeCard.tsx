'use client';

import Link from 'next/link';
import type { Recipe } from '@/types';
import { useCatalog } from '@/state/CatalogProvider';
import { Avatar } from '@/components/ui/Avatar';
import { FollowButton } from '@/components/ui/FollowButton';
import { KashrutBadge, Tag } from '@/components/ui/KashrutBadge';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { RecipeActions } from './RecipeActions';
import styles from './RecipeCard.module.css';

/** A recipe post in the home feed. */
export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const creator = useCatalog().getCreator(recipe.creatorId);
  const href = `/recipe/${recipe.id}`;
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Avatar creator={creator} size={40} />
        <div className={styles.who}>
          <div className={styles.creator}>{creator.name}</div>
          <div className={styles.ago}>{recipe.ago}</div>
        </div>
        <FollowButton creatorId={creator.id} />
      </div>

      <Link href={href} className={styles.mediaLink} aria-label={`לפתוח את המתכון ${recipe.title}`}>
        <MediaPlaceholder
          className={styles.media}
          color={recipe.color}
          video={recipe.video}
          label={recipe.video ? `סרטון · ${recipe.mediaLength}` : recipe.mediaLength}
        />
      </Link>

      <div className={styles.actions}>
        <RecipeActions recipe={recipe} />
      </div>

      <div className={styles.info}>
        <Link href={href} className={styles.title}>{recipe.title}</Link>
        <p className={styles.desc}>{recipe.description}</p>
        <div className={styles.tags}>
          <KashrutBadge kashrut={recipe.kashrut} />
          <Tag>{recipe.time}</Tag>
          <Tag>{recipe.difficulty}</Tag>
          <span className={styles.cooked}>· הכינו את זה: {recipe.cookedCount}</span>
        </div>
      </div>
    </article>
  );
}
