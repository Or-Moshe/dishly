'use client';

import { usePathname } from 'next/navigation';
import { SuggestedCreators } from '@/components/feed/SuggestedCreators';
import styles from './RightRail.module.css';

/** Wide-screen side column. The recipe page uses its own side column instead. */
export function RightRail() {
  const pathname = usePathname();
  if (pathname.startsWith('/recipe')) return null;
  return (
    <aside className={styles.rail}>
      <SuggestedCreators />
      <p className={styles.note}>תוכן דמו: היוצרים והמתכונים בדויים.</p>
    </aside>
  );
}
