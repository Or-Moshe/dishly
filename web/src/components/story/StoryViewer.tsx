'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import type { Story } from '@/types';
import { useCatalog } from '@/state/CatalogProvider';
import { CloseIcon } from '@/components/ui/icons';
import styles from './StoryViewer.module.css';

interface Props {
  stories: Story[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/** Full-screen story on mobile, centered phone-sized card on desktop. */
export function StoryViewer({ stories, index, onChange, onClose }: Props) {
  const { getCreator } = useCatalog();
  const story = stories[index];
  const creator = getCreator(story.creatorId);
  const next = () => (index + 1 < stories.length ? onChange(index + 1) : onClose());

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') next();
      if (e.key === 'ArrowRight' && index > 0) onChange(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={`סטורי של ${creator.name}`}>
      <div className={styles.frame} style={{ background: creator.color }}>
        <div className={styles.bars}>
          {stories.map((s, i) => (
            <span key={s.id} className={`${styles.bar} ${i <= index ? styles.barDone : ''}`} />
          ))}
        </div>
        <div className={styles.header}>
          <span className={styles.initial}>{creator.initial}</span>
          <span className={styles.name}>{creator.name}</span>
          <button type="button" className={styles.close} aria-label="סגירה" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <button type="button" className={styles.text} onClick={next}>
          {story.text}
        </button>
        <Link href={`/recipe/${story.recipeId}`} className={styles.cta} onClick={onClose}>
          למתכון המלא
        </Link>
      </div>
    </div>
  );
}
