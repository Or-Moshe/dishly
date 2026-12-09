'use client';

import Link from 'next/link';
import type { Recipe } from '@/types';
import { useAppState } from '@/state/AppStateProvider';
import { useToast } from '@/state/ToastProvider';
import { demoComments } from '@/data/community';
import { BookmarkIcon, CommentIcon, HeartIcon, ShareIcon } from '@/components/ui/icons';
import styles from './RecipeActions.module.css';

/** Like / comment / share / save buttons for a recipe post. */
export function RecipeActions({ recipe }: { recipe: Recipe }) {
  const { liked, saved, userComments, toggleLike, toggleSave } = useAppState();
  const toast = useToast();
  const isLiked = !!liked[recipe.id];
  const commentCount = demoComments.length + (userComments[recipe.id]?.length ?? 0);

  return (
    <div className={styles.actions}>
      <button type="button" className={styles.btn} aria-label="לייק" aria-pressed={isLiked} onClick={() => toggleLike(recipe.id)}>
        <HeartIcon className={isLiked ? styles.liked : undefined} fill={isLiked ? 'currentColor' : 'none'} />
        {recipe.likes + (isLiked ? 1 : 0)}
      </button>
      <Link href={`/recipe/${recipe.id}#comments`} className={styles.btn} aria-label="תגובות">
        <CommentIcon />
        {commentCount}
      </Link>
      <button type="button" className={styles.btn} aria-label="שיתוף" onClick={() => toast('הקישור הועתק. אפשר להדביק בוואטסאפ')}>
        <ShareIcon />
      </button>
      <span className={styles.spacer} />
      <button type="button" className={styles.btn} aria-label="שמירה" aria-pressed={!!saved[recipe.id]} onClick={() => toggleSave(recipe.id)}>
        <BookmarkIcon fill={saved[recipe.id] ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}
