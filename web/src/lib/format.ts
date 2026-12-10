const FRACTIONS: [number, string][] = [
  [0.25, '¼'], [0.33, '⅓'], [0.5, '½'], [0.67, '⅔'], [0.75, '¾'],
];

/** Formats an ingredient quantity, using unicode fractions where they fit (1.5 → "1 ½"). */
export function formatQty(q: number): string {
  const v = Math.round(q * 100) / 100;
  const whole = Math.floor(v);
  const frac = v - whole;
  if (frac < 0.05) return String(whole);
  for (const [x, sym] of FRACTIONS) {
    if (Math.abs(frac - x) < 0.06) return (whole ? `${whole} ` : '') + sym;
  }
  return String(Math.round(v * 10) / 10);
}

export function scaledIngredient(qty: number, unit: string, factor: number): string {
  return `${formatQty(qty * factor)} ${unit}`.trim();
}

/** Hebrew relative time for a post: "לפני 4 שעות", "אתמול", "לפני שבועיים". */
export function formatAgo(iso: string, now: Date = new Date()): string {
  const minutes = Math.max(0, Math.round((now.getTime() - new Date(iso).getTime()) / 60000));
  if (minutes < 1) return 'עכשיו';
  if (minutes < 60) return minutes === 1 ? 'לפני דקה' : `לפני ${minutes} דקות`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? 'לפני שעה' : hours === 2 ? 'לפני שעתיים' : `לפני ${hours} שעות`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'אתמול';
  if (days < 7) return days === 2 ? 'לפני יומיים' : `לפני ${days} ימים`;
  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? 'לפני שבוע' : weeks === 2 ? 'לפני שבועיים' : `לפני ${weeks} שבועות`;
  const months = Math.floor(days / 30);
  if (months < 12) return months <= 1 ? 'לפני חודש' : months === 2 ? 'לפני חודשיים' : `לפני ${months} חודשים`;
  return 'לפני יותר משנה';
}
