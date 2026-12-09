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
