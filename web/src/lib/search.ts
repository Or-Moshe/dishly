import type { Recipe } from '@/types';

type FilterKind = 'dish' | 'kashrut' | 'tag';

export interface DetectedFilter {
  kind: FilterKind;
  value: string;
}

const FILTER_LABEL: Record<FilterKind, string> = {
  dish: 'סוג מנה',
  kashrut: 'כשרות',
  tag: 'תגית',
};

/**
 * Word → filter dictionary. A stand-in for the LLM query parser planned for the MVP:
 * it maps free Hebrew words (including common misspellings) to structured filters.
 */
const DICTIONARY: Record<string, [FilterKind, string]> = {
  'סלט': ['dish', 'סלט'], 'סלטים': ['dish', 'סלט'],
  'קינוח': ['dish', 'קינוח'], 'קינוחים': ['dish', 'קינוח'], 'עוגה': ['dish', 'קינוח'],
  'עיקרית': ['dish', 'עיקרית'],
  'חלבי': ['kashrut', 'חלבי'], 'חלבית': ['kashrut', 'חלבי'], 'חלביים': ['kashrut', 'חלבי'],
  'בשרי': ['kashrut', 'בשרי'], 'בשרית': ['kashrut', 'בשרי'],
  'פרווה': ['kashrut', 'פרווה'],
  'חריף': ['tag', 'חריף'], 'חריפה': ['tag', 'חריף'],
  'מטבוחה': ['tag', 'מטבוחה'], 'מטבוכה': ['tag', 'מטבוחה'],
  'שבת': ['tag', 'שבת'], 'לשבת': ['tag', 'שבת'],
  'מהיר': ['tag', 'ארוחה מהירה'], 'מהירה': ['tag', 'ארוחה מהירה'],
  'שוקולד': ['tag', 'שוקולד'], 'טבעוני': ['tag', 'טבעוני'],
  'חמין': ['tag', 'חמין'], 'בוקר': ['tag', 'בוקר'],
};

export const searchSuggestions = [
  'חפש לי סלט מטבוחה חריף',
  'קינוח פרווה לשבת',
  'ארוחה מהירה חלבית',
  'מטבוכה',
];

export function parseQuery(query: string): DetectedFilter[] {
  const found: DetectedFilter[] = [];
  for (const word of query.trim().split(/\s+/)) {
    const hit = DICTIONARY[word];
    if (hit && !found.some((f) => f.kind === hit[0] && f.value === hit[1])) {
      found.push({ kind: hit[0], value: hit[1] });
    }
  }
  return found;
}

export function filterLabel(f: DetectedFilter): string {
  return `${FILTER_LABEL[f.kind]}: ${f.value}`;
}

function matches(recipe: Recipe, f: DetectedFilter): boolean {
  if (f.kind === 'dish') return recipe.dish === f.value;
  if (f.kind === 'kashrut') return recipe.kashrut === f.value;
  return recipe.tags.includes(f.value);
}

export function searchRecipes(all: Recipe[], query: string) {
  const q = query.trim();
  if (!q) return { filters: [], results: [] as Recipe[] };
  const filters = parseQuery(q);
  const results = filters.length
    ? all.filter((r) => filters.every((f) => matches(r, f)))
    : all.filter((r) => r.title.includes(q) || r.description.includes(q));
  return { filters, results };
}
