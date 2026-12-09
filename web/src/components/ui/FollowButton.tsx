'use client';

import { useAppState } from '@/state/AppStateProvider';
import styles from './FollowButton.module.css';

export function FollowButton({ creatorId }: { creatorId: string }) {
  const { following, toggleFollow } = useAppState();
  const on = !!following[creatorId];
  return (
    <button
      type="button"
      className={`${styles.btn} ${on ? styles.following : styles.follow}`}
      onClick={() => toggleFollow(creatorId)}
      aria-pressed={on}
    >
      {on ? 'נעקב' : 'עקוב'}
    </button>
  );
}
