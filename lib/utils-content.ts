import type { Dish } from './types';
import { ALLERGEN_RULES, AVOID_RULES } from './conditions';

export const rupee = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const esc = (s: string) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
export const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
export const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);

export const density = (m: Dish) => (m.pro / m.kcal) * 100;
export const densityLabel = (d: number) => (d >= 8 ? 'Lean' : d >= 6 ? 'Balanced' : d >= 4 ? 'Carb-led' : 'Energy-led');

const hayFor = (m: Dish) => m.n + ' ' + m.d + ' ' + m.ing.map((i) => i[0]).join(' ');

export const allergensFor = (m: Dish): string[] => {
  const hay = hayFor(m);
  return ALLERGEN_RULES.filter((r) => r[1].test(hay)).map((r) => r[0]);
};

export const avoidsFor = (m: Dish): string[] => {
  const hay = hayFor(m);
  return AVOID_RULES.filter((r) => r[1].test(hay)).map((r) => r[0]);
};

export const fibreOf = (m: Dish) => Math.round(m.carb * 0.14);

export const slotFor = (cat: string) =>
  cat === 'Oat bowls' || cat === 'French toast' ? 'Breakfast' : 'Lunch or dinner';

export const bmiBand = (b: number) => {
  if (b < 18.5) return 'Underweight';
  if (b < 23) return 'Healthy range (Asian cut-off)';
  if (b < 25) return 'Above the Asian healthy cut-off';
  if (b < 30) return 'Overweight';
  return 'Obese';
};

export const condName = (v: string, CONDITION_MAP: Record<string, any>) =>
  v.startsWith('other:') ? v.slice(6) : CONDITION_MAP[v] ? CONDITION_MAP[v].label : v;
export const allgName = (v: string) => (v.startsWith('other:') ? v.slice(6) : v);
