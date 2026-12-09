'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BellIcon, PlusIcon } from '@/components/ui/icons';
import { useToast } from '@/state/ToastProvider';
import { myProfile } from '@/data/myContent';
import { activeNavHref, navItems } from './navItems';
import styles from './Sidebar.module.css';

/** Desktop navigation (hidden on mobile). */
export function Sidebar() {
  const active = activeNavHref(usePathname());
  const toast = useToast();
  return (
    <aside className={`${styles.sidebar} desktop-only`}>
      <Link href="/" className={styles.logo}>Dishly</Link>
      <nav className={styles.nav} aria-label="ניווט ראשי">
        {navItems
          .filter((n) => n.href !== '/upload')
          .map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className={`${styles.item} ${active === href ? styles.active : ''}`}
              aria-current={active === href ? 'page' : undefined}
            >
              <Icon size={22} />
              {label}
            </Link>
          ))}
        <button type="button" className={styles.item} onClick={() => toast('אין התראות חדשות')}>
          <BellIcon size={22} />
          התראות
        </button>
      </nav>
      <Link href="/upload" className={styles.upload}>
        <PlusIcon size={20} />
        מתכון חדש
      </Link>
      <span className={styles.spacer} />
      <Link href="/me" className={styles.profile}>
        <span className={styles.profileAvatar}>{myProfile.initial}</span>
        {myProfile.name}
      </Link>
    </aside>
  );
}
