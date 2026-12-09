import type { Creator } from '@/types';

export const creators: Creator[] = [
  { id: 'dana', name: 'דנה בישולים', initial: 'ד', color: '#C2410C' },
  { id: 'yossi', name: 'יוסי והמחבת', initial: 'י', color: '#1D4ED8' },
  { id: 'rachel', name: 'סבתא רחל', initial: 'ר', color: '#7C3AED' },
  { id: 'michal', name: 'מיכל אופה', initial: 'מ', color: '#BE185D' },
  { id: 'amit', name: 'עמית צמחוני', initial: 'ע', color: '#15803D' },
];

const byId = new Map(creators.map((c) => [c.id, c]));

export function getCreator(id: string): Creator {
  const c = byId.get(id);
  if (!c) throw new Error(`Unknown creator: ${id}`);
  return c;
}
