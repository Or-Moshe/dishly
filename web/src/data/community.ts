import type { Comment, CookedItEntry } from '@/types';

/** Demo comments shown under every recipe until a backend exists. */
export const demoComments: Comment[] = [
  { author: 'שירן', text: 'הכנתי לשבת והיה מושלם, תודה!' },
  { author: 'אבי', text: 'כמה זמן זה מחזיק במקרר?' },
  { author: 'ליאת', text: 'הוספתי עוד שום, יצא מעולה' },
];

/** Demo "I cooked it" responses. */
export const demoCookedIt: CookedItEntry[] = [
  { author: 'שירן', rating: 5, note: 'יצא בדיוק כמו בסרטון', color: '#9A3412' },
  { author: 'טל', rating: 4, note: 'הפחתתי חריף לילדים', color: '#B45309' },
  { author: 'מאיה', rating: 5, note: 'הכפלתי כמויות לאירוח', color: '#7C2D12' },
];
