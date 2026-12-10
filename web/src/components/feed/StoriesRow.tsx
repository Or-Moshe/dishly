'use client';

import type { Story } from '@/types';
import { useCatalog } from '@/state/CatalogProvider';
import { useAppState } from '@/state/AppStateProvider';
import { Avatar } from '@/components/ui/Avatar';
import styles from './StoriesRow.module.css';

interface Props {
  stories: Story[];
  onOpen: (index: number) => void;
}

export function StoriesRow({ stories, onOpen }: Props) {
  const { following } = useAppState();
  const { getCreator } = useCatalog();
  return (
    <div className={styles.row} role="list" aria-label="סטוריז">
      {stories.map((story, i) => {
        const creator = getCreator(story.creatorId);
        return (
          <button key={story.id} type="button" role="listitem" className={styles.story} onClick={() => onOpen(i)}>
            <span className={`${styles.ring} ${following[creator.id] ? styles.ringActive : ''}`}>
              <Avatar creator={creator} size={56} />
            </span>
            <span className={styles.name}>{creator.name}</span>
          </button>
        );
      })}
    </div>
  );
}
