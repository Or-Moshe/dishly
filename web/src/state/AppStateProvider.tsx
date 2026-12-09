'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Comment } from '@/types';
import { getRecipe } from '@/data/recipes';
import { dishGroupLabel } from '@/data/categories';
import { useToast } from './ToastProvider';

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

/**
 * Client-side user state (saves, likes, follows, comments).
 * Lives in memory for the demo; will be backed by Supabase in the MVP.
 */
export function AppStateProvider({ children }: { children: ReactNode }) {
  const toast = useToast();
  const [saved, setSaved] = useState<Flags>({ r1: true, r3: true, r4: true });
  const [liked, setLiked] = useState<Flags>({});
  const [following, setFollowing] = useState<Flags>({ dana: true, rachel: true });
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
    [saved, liked, following, userComments, toast],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState(): AppState {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
