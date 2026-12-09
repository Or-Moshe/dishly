'use client';

import { useAppState } from '@/state/AppStateProvider';
import styles from './RecipeButtons.module.css';

interface Props {
  recipeId: string;
  onCook: () => void;
  /** Vertical layout (desktop side panel). */
  stacked?: boolean;
}

/** "Save" and "Cook mode" buttons. */
export function RecipeButtons({ recipeId, onCook, stacked = false }: Props) {
  const { saved, toggleSave } = useAppState();
  const isSaved = !!saved[recipeId];
  const save = (
    <button type="button" className={`${styles.save} ${isSaved ? styles.saved : ''}`} onClick={() => toggleSave(recipeId)} aria-pressed={isSaved}>
      {isSaved ? 'נשמר' : 'שמירה'}
    </button>
  );
  const cook = (
    <button type="button" className={styles.cook} onClick={onCook}>
      מצב בישול
    </button>
  );
  return <div className={stacked ? styles.stacked : styles.row}>{stacked ? <>{cook}{save}</> : <>{save}{cook}</>}</div>;
}
