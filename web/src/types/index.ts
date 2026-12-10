export type Kashrut = 'חלבי' | 'בשרי' | 'פרווה';
export type DishType = 'סלט' | 'עיקרית' | 'קינוח';
export type Difficulty = 'קל' | 'בינוני' | 'קשה';

export interface Creator {
  id: string;
  name: string;
  /** Letter shown in the avatar until real profile photos exist. */
  initial: string;
  color: string;
}

export interface Ingredient {
  qty: number;
  unit: string;
  name: string;
}

export interface Recipe {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  kashrut: Kashrut;
  dish: DishType;
  time: string;
  difficulty: Difficulty;
  baseServings: number;
  video: boolean;
  /** Video length ("1:20") or photo count ("5 תמונות"). */
  mediaLength: string;
  likes: number;
  cookedCount: number;
  commentsCount: number;
  /** Placeholder color for the media until real photos/videos exist. */
  color: string;
  ago: string;
  tags: string[];
  ingredients: Ingredient[];
  steps: string[];
  /** Demo content is removed before public launch. */
  isDemo: boolean;
}

/** Demo recipes in src/data: the comment count comes from the shared demo comments. */
export type DemoRecipe = Omit<Recipe, 'commentsCount'>;

export interface Story {
  id: string;
  creatorId: string;
  text: string;
  recipeId: string;
}

export interface Category {
  id: string;
  label: string;
  dish?: DishType;
  kashrut?: Kashrut;
  tag?: string;
}

export interface Comment {
  id?: string;
  author: string;
  text: string;
}

export interface CookedItEntry {
  id?: string;
  author: string;
  rating: number;
  note: string;
  color: string;
}

export type MyContentTab = 'posts' | 'stories' | 'comments';

export interface MyContentItem {
  title: string;
  meta: string;
  color: string;
}

/** Everything the feed, search and saved pages need, loaded once per request. */
export interface Catalog {
  source: 'supabase' | 'demo';
  recipes: Recipe[];
  creators: Creator[];
  stories: Story[];
  categories: Category[];
  /** Starting state for the in-memory saves/follows until sign-in is added. */
  initialSaved: string[];
  initialFollowing: string[];
}

/** One recipe page: the recipe, its creator and its community responses. */
export interface RecipePageData {
  recipe: Recipe;
  creator: Creator;
  comments: Comment[];
  cookedIt: CookedItEntry[];
}
