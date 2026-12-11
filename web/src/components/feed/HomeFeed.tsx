'use client';

import { useState } from 'react';
import { matchesCategory } from '@/lib/filters';
import { useAppState } from '@/state/AppStateProvider';
import { useCatalog } from '@/state/CatalogProvider';
import { StoryViewer } from '@/components/story/StoryViewer';
import { StoriesRow } from './StoriesRow';
import { CategoryChips } from './CategoryChips';
import { FeedTabs, type FeedMode } from './FeedTabs';
import { RecipeCard } from './RecipeCard';
import styles from './HomeFeed.module.css';

/** Home screen: stories row, category filter, "for you / following" tabs and the vertical feed. */
export function HomeFeed() {
  const { following } = useAppState();
  const { recipes, stories, categories } = useCatalog();
  const [categoryId, setCategoryId] = useState('all');
  const [mode, setMode] = useState<FeedMode>('foryou');
  const [openStory, setOpenStory] = useState<number | null>(null);

  const category = categories.find((c) => c.id === categoryId) ?? categories[0];
  const feed = recipes
    .filter((r) => matchesCategory(r, category))
    .filter((r) => mode === 'foryou' || following[r.creatorId]);

  return (
    <>
      <StoriesRow stories={stories} onOpen={setOpenStory} />
      <CategoryChips categories={categories} activeId={categoryId} onChange={setCategoryId} />
      <FeedTabs mode={mode} onChange={setMode} />

      {feed.length === 0 ? (
        <p className={styles.empty}>אין עדיין מתכונים כאן. עקבו אחרי יוצרים או נסו קטגוריה אחרת.</p>
      ) : (
        feed.map((r) => <RecipeCard key={r.id} recipe={r} />)
      )}

      {openStory !== null && (
        <StoryViewer stories={stories} index={openStory} onChange={setOpenStory} onClose={() => setOpenStory(null)} />
      )}
    </>
  );
}
