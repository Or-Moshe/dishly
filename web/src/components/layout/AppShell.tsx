import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';
import { RightRail } from './RightRail';
import styles from './AppShell.module.css';

/**
 * One responsive layout for every screen size:
 * mobile gets a top bar + bottom nav, desktop gets a sidebar, a search bar and a right rail.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.column}>
        <TopBar />
        <div className={styles.content}>
          <main className={styles.main}>{children}</main>
          <RightRail />
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
