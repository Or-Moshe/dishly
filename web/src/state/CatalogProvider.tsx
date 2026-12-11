'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { Catalog, Creator, Recipe } from '@/types';

interface CatalogValue extends Catalog {
  getRecipe: (id: string) => Recipe | undefined;
  getCreator: (id: string) => Creator;
}

const CatalogContext = createContext<CatalogValue | null>(null);

const UNKNOWN_CREATOR: Creator = { id: '', name: 'משתמש', initial: '?', color: '#6B7280' };

/** Makes the server-loaded catalog (Supabase or demo) available to client components. */
export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  const value = useMemo<CatalogValue>(() => {
    const recipes = new Map(catalog.recipes.map((r) => [r.id, r]));
    const creators = new Map(catalog.creators.map((c) => [c.id, c]));
    return {
      ...catalog,
      getRecipe: (id) => recipes.get(id),
      getCreator: (id) => creators.get(id) ?? { ...UNKNOWN_CREATOR, id },
    };
  }, [catalog]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogValue {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used inside CatalogProvider');
  return ctx;
}
