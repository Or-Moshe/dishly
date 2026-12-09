'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BackIcon, BellIcon } from '@/components/ui/icons';
import { useToast } from '@/state/ToastProvider';
import { HeaderSearch } from '@/components/search/HeaderSearch';
import { pageTitle } from './navItems';
import styles from './TopBar.module.css';

export function TopBar() {
  const pathname = usePathname();
  const toast = useToast();
  const showBack = pathname.startsWith('/recipe');

  return (
    <header className={styles.bar}>
      {showBack && (
        <Link href="/" className={styles.back} aria-label="חזרה">
          <BackIcon size={20} />
          <span className="desktop-only">חזרה</span>
        </Link>
      )}

      {/* Mobile: page title + notifications */}
      <div className={`${styles.title} mobile-only`}>{pageTitle(pathname)}</div>
      <button type="button" className={`${styles.icon} mobile-only`} aria-label="התראות" onClick={() => toast('אין התראות חדשות')}>
        <BellIcon size={22} />
      </button>

      {/* Desktop: free-text search */}
      <div className={`${styles.search} desktop-only`}>
        <HeaderSearch />
      </div>
    </header>
  );
}
