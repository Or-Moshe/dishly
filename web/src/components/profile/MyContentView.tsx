'use client';

import { useState } from 'react';
import type { MyContentTab } from '@/types';
import { myContent, myContentTabs } from '@/data/myContent';
import { Pill } from '@/components/ui/Pill';
import { ProfileHeader } from './ProfileHeader';
import styles from './MyContentView.module.css';

/** "My content": my posts, stories and comments. */
export function MyContentView() {
  const [tab, setTab] = useState<MyContentTab>('posts');
  return (
    <div className={styles.page}>
      <ProfileHeader />
      <div className={styles.tabs}>
        {myContentTabs.map((t) => (
          <Pill key={t.id} active={tab === t.id} onClick={() => setTab(t.id)}>
            {t.label}
          </Pill>
        ))}
      </div>
      <ul className={styles.list}>
        {myContent[tab].map((item) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.thumb} style={{ background: item.color }} />
            <div className={styles.text}>
              <div className={styles.title}>{item.title}</div>
              <div className={styles.meta}>{item.meta}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
