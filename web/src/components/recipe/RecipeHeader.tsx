'use client';

import type { Recipe } from '@/types';
import { getCreator } from '@/data/creators';
import { useToast } from '@/state/ToastProvider';
import { Avatar } from '@/components/ui/Avatar';
import { FollowButton } from '@/components/ui/FollowButton';
import styles from './RecipeHeader.module.css';

export function RecipeHeader({ recipe }: { recipe: Recipe }) {
  const creator = getCreator(recipe.creatorId);
  const toast = useToast();
  return (
    <header>
      <h1 className={styles.title}>{recipe.title}</h1>
      <p className={styles.desc}>{recipe.description}</p>
      <div className={styles.creatorRow}>
        <Avatar creator={creator} size={40} />
        <span className={styles.creator}>{creator.name}</span>
        <FollowButton creatorId={creator.id} />
        <button type="button" className={`${styles.share} desktop-only`} onClick={() => toast('הקישור הועתק. אפשר להדביק בוואטסאפ')}>
          שיתוף
        </button>
      </div>
    </header>
  );
}
