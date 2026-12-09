'use client';

import { Suspense } from 'react';
import { SearchInput } from './SearchInput';
import { useSearchQuery } from './useSearchQuery';

const PLACEHOLDER = 'חפשו בשפה חופשית, למשל: חפש לי סלט מטבוחה חריף';

function HeaderSearchInner() {
  const [query, setQuery] = useSearchQuery();
  return <SearchInput id="header-search" label="חיפוש מתכונים" value={query} onChange={setQuery} placeholder={PLACEHOLDER} />;
}

/** Desktop top-bar search. Typing jumps to the search page. */
export function HeaderSearch() {
  return (
    <Suspense fallback={<SearchInput id="header-search" label="חיפוש מתכונים" value="" onChange={() => {}} placeholder={PLACEHOLDER} />}>
      <HeaderSearchInner />
    </Suspense>
  );
}
