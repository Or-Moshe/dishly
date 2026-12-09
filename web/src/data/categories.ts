import type { Category, DishType } from '@/types';

export const categories: Category[] = [
  { id: 'all', label: 'הכל' },
  { id: 'dairySalad', label: 'סלטים חלביים', dish: 'סלט', kashrut: 'חלבי' },
  { id: 'parveDessert', label: 'קינוחים פרווה', dish: 'קינוח', kashrut: 'פרווה' },
  { id: 'hamin', label: 'חמין לשבת', tag: 'חמין' },
  { id: 'shabbat', label: 'לשבת', tag: 'שבת' },
  { id: 'quick', label: 'ארוחה מהירה', tag: 'ארוחה מהירה' },
  { id: 'vegan', label: 'טבעוני', tag: 'טבעוני' },
];

/** Plural label used for grouping (e.g. on the saved page). */
export const dishGroupLabel: Record<DishType, string> = {
  'סלט': 'סלטים',
  'עיקרית': 'עיקריות',
  'קינוח': 'קינוחים',
};

export const dishOrder: DishType[] = ['סלט', 'עיקרית', 'קינוח'];
