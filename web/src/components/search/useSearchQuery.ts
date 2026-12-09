'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

/** The search query lives in the URL (/search?q=...) so results can be shared and survive refresh. */
export function useSearchQuery(): [string, (q: string) => void] {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const query = pathname === '/search' ? params.get('q') ?? '' : '';

  const setQuery = useCallback(
    (q: string) => {
      const url = q ? `/search?q=${encodeURIComponent(q)}` : '/search';
      if (pathname === '/search') router.replace(url, { scroll: false });
      else router.push(url);
    },
    [pathname, router],
  );

  return [query, setQuery];
}
