import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SearchView } from '@/components/search/SearchView';

export const metadata: Metadata = { title: 'חיפוש · Dishly' };

export default function SearchPage() {
  return (
    <Suspense>
      <SearchView />
    </Suspense>
  );
}
