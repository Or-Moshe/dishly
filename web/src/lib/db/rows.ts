import type { Difficulty, DishType, Ingredient, Kashrut } from '@/types';

/** Row shapes returned by the queries in this folder (see supabase/migrations). */

export interface ProfileRow {
  id: string;
  display_name: string;
  avatar_color: string;
  avatar_url: string | null;
}

export interface MediaRow {
  kind: 'photo' | 'video';
  duration_seconds: number | null;
  position: number;
}

export interface RecipeRow {
  id: string;
  profile_id: string;
  title: string;
  description: string;
  kashrut: Kashrut;
  dish: DishType;
  time_label: string;
  difficulty: Difficulty;
  base_servings: number;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  cover_color: string;
  likes_count: number;
  comments_count: number;
  cooked_count: number;
  is_demo: boolean;
  created_at: string;
  profile: ProfileRow | null;
  media: MediaRow[] | null;
}

export interface StoryRow {
  id: string;
  profile_id: string;
  recipe_id: string | null;
  text: string;
  profile: ProfileRow | null;
}

export interface CategoryRow {
  id: string;
  label: string;
  dish: DishType | null;
  kashrut: Kashrut | null;
  tag: string | null;
}

export interface CommentRow {
  id: string;
  body: string;
  profile: Pick<ProfileRow, 'display_name'> | null;
}

export interface CookedItRow {
  id: string;
  rating: number;
  note: string;
  cover_color: string;
  profile: Pick<ProfileRow, 'display_name'> | null;
}

const PROFILE_COLUMNS = 'id, display_name, avatar_color, avatar_url';

export const RECIPE_SELECT = `id, profile_id, title, description, kashrut, dish, time_label, difficulty, base_servings,
  tags, ingredients, steps, cover_color, likes_count, comments_count, cooked_count, is_demo, created_at,
  profile:profiles(${PROFILE_COLUMNS}), media:recipe_media(kind, duration_seconds, position)`;

export const STORY_SELECT = `id, profile_id, recipe_id, text, profile:profiles(${PROFILE_COLUMNS})`;
