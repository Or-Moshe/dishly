'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Comment } from '@/types';
import { dishGroupLabel } from '@/data/categories';
import { useToast } from './ToastProvider';
import { useCatalog } from './CatalogProvider';

type Flags = Record<string, boolean>;

interface AppState {
  saved: Flags;
  liked: Flags;
  following: Flags;
  userComments: Record<string, Comment[]>;
  toggleSave: (recipeId: string) => void;
  toggleLike: (recipeId: string) => void;
  toggleFollow: (creatorId: string) => void;
  addComment: (recipeId: string, text: string) => void;
}

const AppStateContext = createContext<AppState | null>(null);

const toFlags = (ids: string[]): Flags => Object.fromEntries(ids.map((id) => [id, true]));

/**
 * Client-side user state (saves, likes, follows, comments).
 * Lives in memory for now; moves to Supabase (likes, saves, follows, comments tables) once sign-in is added.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const { getRecipe, initialSaved, initialFollowing } = useCatalog();
  const [saved, setSaved] = useState<Flags>(() => toFlags(initialSaved));
  const [liked, setLiked] = useState<Flags>({});
  const [following, setFollowing] = useState<Flags>(() => toFlags(initialFollowing));
  const [userComments, setUserComments] = useState<Record<string, Comment[]>>({});

  const value = useMemo<AppState>(
    () => ({
      saved,
      liked,
      following,
      userComments,
      toggleSave: (id) => {
        const next = !saved[id];
        setSaved({ ...saved, [id]: next });
        const recipe = getRecipe(id);
        toast(next && recipe ? `נשמר בשמורים, בקטגוריה ${dishGroupLabel[recipe.dish]}` : 'הוסר מהשמורים');
      },
      toggleLike: (id) => setLiked({ ...liked, [id]: !liked[id] }),
      toggleFollow: (id) => setFollowing({ ...following, [id]: !following[id] }),
      addComment: (id, text) =>
        setUserComments({ ...userComments, [id]: [...(userComments[id] ?? []), { author: 'אני', text }] }),
    }),
    [saved, liked, following, userComments, toast, getRecipe],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
