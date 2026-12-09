'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { activeNavHref, navItems } from './navItems';
import styles from './BottomNav.module.css';

/** Mobile tab bar (hidden on desktop). */
export function BottomNav() {
  const active = activeNavHref(usePathname());
  return (
    <nav className={`${styles.nav} mobile-only`} aria-label="ניווט ראשי">
      {navItems.map(({ href, label, Icon }) => {
        const on = active === href;
        const isUpload = href === '/upload';
        return (
          <Link key={href} href={href} className={`${styles.item} ${on ? styles.active : ''}`} aria-current={on ? 'page' : undefined}>
            {isUpload ? (
              <span className={styles.uploadIcon}>
                <Icon size={20} />
              </span>
            ) : (
              <Icon size={24} />
            )}
            <span className={styles.label}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
