import type { ComponentType } from 'react';
import { BookmarkIcon, HomeIcon, PlusIcon, SearchIcon, UserIcon } from '@/components/ui/icons';

export interface NavItem {
  href: string;
  label: string;
  /** Title shown in the mobile top bar on this page. */
  title: string;
  Icon: ComponentType<{ size?: number }>;
}

export const navItems: NavItem[] = [
  { href: '/', label: 'בית', title: 'Dishly', Icon: HomeIcon },
  { href: '/search', label: 'חיפוש', title: 'חיפוש', Icon: SearchIcon },
  { href: '/upload', label: 'העלאה', title: 'העלאה', Icon: PlusIcon },
  { href: '/saved', label: 'שמורים', title: 'שמורים', Icon: BookmarkIcon },
  { href: '/me', label: 'התוכן שלי', title: 'התוכן שלי', Icon: UserIcon },
];

/** The nav item a path belongs to. Recipe pages count as home. */
export function activeNavHref(pathname: string): string {
  if (pathname.startsWith('/recipe')) return '/';
  const hit = navItems.find((n) => n.href !== '/' && pathname.startsWith(n.href));
  return hit ? hit.href : '/';
}

export function pageTitle(pathname: string): string {
  if (pathname.startsWith('/recipe')) return 'מתכון';
  return navItems.find((n) => n.href === activeNavHref(pathname))?.title ?? 'Dishly';
}
