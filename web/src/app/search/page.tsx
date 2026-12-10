import { Suspense } from 'react';
import type { Metadata } from 'next';
import { SearchView } from '@/components/search/SearchView';
import { searchRecipeIds } from '@/lib/db/recipes';

export const metadata: Metadata = { title: 'חיפוש · Dishly' };

interface Props {
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function SearchPage({ searchParams }: Props) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw) ?? '';
  const serverResultIds = await searchRecipeIds(q);
  return (
    <Suspense>
      <SearchView serverResultIds={serverResultIds} serverQuery={q} />
    </Suspense>
  );
}
