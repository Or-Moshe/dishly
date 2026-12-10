'use client';

import { useCatalog } from '@/state/CatalogProvider';
import { Avatar } from '@/components/ui/Avatar';
import { FollowButton } from '@/components/ui/FollowButton';
import styles from './SuggestedCreators.module.css';

export function SuggestedCreators() {
  const { creators, recipes } = useCatalog();
  return (
    <section className={styles.box}>
      <h2 className={styles.heading}>יוצרים מומלצים</h2>
      {creators.map((c) => {
        const count = recipes.filter((r) => r.creatorId === c.id).length;
        return (
          <div key={c.id} className={styles.row}>
            <Avatar creator={c} size={40} />
            <div className={styles.who}>
              <div className={styles.name}>{c.name}</div>
              <div className={styles.count}>{count} מתכונים</div>
            </div>
            <FollowButton creatorId={c.id} />
          </div>
        );
      })}
    </section>
  );
}
