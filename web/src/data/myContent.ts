import type { MyContentItem, MyContentTab } from '@/types';

export const myProfile = {
  initial: 'א',
  name: 'הפרופיל שלי',
  stats: '3 פוסטים · 128 עוקבים · 64 נעקבים',
};

export const myContentTabs: { id: MyContentTab; label: string }[] = [
  { id: 'posts', label: 'פוסטים' },
  { id: 'stories', label: 'סטוריז' },
  { id: 'comments', label: 'תגובות' },
];

export const myContent: Record<MyContentTab, MyContentItem[]> = {
  posts: [
    { title: 'פסטה ברוטב עגבניות של בית', meta: 'מתכון · 41 לייקים · 6 תגובות', color: '#B91C1C' },
    { title: 'הכנתי את זה: עוגת שוקולד פרווה', meta: 'הכנתי את זה · דירוג 5/5', color: '#422006' },
    { title: 'קציצות דגים ברוטב', meta: 'טיוטה', color: '#0E7490' },
  ],
  stories: [
    { title: 'פסטה ברגע', meta: 'פעיל · עוד 18 שעות', color: '#B91C1C' },
    { title: 'הכנות לשבת', meta: 'בארכיון · סטורי מוצמד', color: '#A16207' },
  ],
  comments: [
    { title: 'על "סלט מטבוחה חריף"', meta: 'אפשר להכין יום קודם?', color: '#E5E7EB' },
    { title: 'על "חמין לשבת"', meta: 'בדיוק כמו של סבתא שלי', color: '#E5E7EB' },
    { title: 'על "מלבי עם סירופ ורדים"', meta: 'מושלם לקיץ', color: '#E5E7EB' },
  ],
};

export const myCollections = [
  { name: 'לשבת הזאת', count: 2 },
  { name: 'של סבתא', count: 1 },
];
