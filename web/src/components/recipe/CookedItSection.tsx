'use client';

import type { CookedItEntry } from '@/types';
import { useToast } from '@/state/ToastProvider';
import styles from './CookedItSection.module.css';

/** "I cooked it" responses: photo of the result, rating and a short note. */
export function CookedItSection({ count, entries }: { count: number; entries: CookedItEntry[] }) {
  const toast = useToast();
  return (
    <section>
      <div className={styles.head}>
        <h2 className={styles.heading}>הכינו את זה ({count})</h2>
        <button type="button" className={styles.cta} onClick={() => toast('כאן נפתח טופס "הכנתי את זה": תמונה, דירוג ותיאור')}>
          הכנתי את זה
        </button>
      </div>
      <div className={styles.grid}>
        {entries.map((k) => (
          <div key={k.id ?? k.author} className={styles.entry}>
            <div className={styles.photo} style={{ background: k.color }} />
            <div className={styles.name}>
              {k.author} · {k.rating}/5
            </div>
            <div className={styles.note}>{k.note}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
