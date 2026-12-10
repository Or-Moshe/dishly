'use client';

import { useCatalog } from '@/state/CatalogProvider';
import { dishGroupLabel, dishOrder } from '@/data/categories';
import { myCollections } from '@/data/myContent';
import { useAppState } from '@/state/AppStateProvider';
import { RecipeTile } from '@/components/ui/RecipeTile';
import styles from './SavedView.module.css';

/** Saved recipes grouped by dish type, plus personal collections. */
export function SavedView() {
  const { saved } = useAppState();
  const { recipes } = useCatalog();
  const savedRecipes = recipes.filter((r) => saved[r.id]);
  const groups = dishOrder
    .map((dish) => ({ dish, items: savedRecipes.filter((r) => r.dish === dish) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>המתכונים ששמרתי</h1>
      <p className={styles.sub}>{savedRecipes.length} מתכונים, מסודרים לפי קטגוריה</p>

      {savedRecipes.length === 0 && <p className={styles.empty}>עוד לא שמרתם מתכונים. לחצו על סימן השמירה בכל מתכון.</p>}

      {groups.map((g) => (
        <section key={g.dish}>
          <h2 className={styles.group}>
            {dishGroupLabel[g.dish]} <span className={styles.groupCount}>({g.items.length})</span>
          </h2>
          <div className={styles.grid}>
            {g.items.map((r) => (
              <RecipeTile key={r.id} recipe={r} />
            ))}
          </div>
        </section>
      ))}

      <h2 className={styles.group}>אוספים שלי</h2>
      <div className={styles.collections}>
        {myCollections.map((c) => (
          <span key={c.name} className={styles.collection}>{c.name} · {c.count}</span>
        ))}
        <button type="button" className={`${styles.collection} ${styles.newCollection}`}>+ אוסף חדש</button>
      </div>
    </div>
  );
}
