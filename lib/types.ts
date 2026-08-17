export interface Dish {
  id: string;
  cat: string;
  ic: string;
  n: string;
  p: number;
  kcal: number;
  pro: number;
  carb: number;
  fat: number;
  oil: number;
  wt: number;
  veg: 0 | 1;
  d: string;
  ing: [string, string][];
  img?: string;
  allergens?: string[]
}

export interface AdminDish extends Dish {
  is_available: boolean;
}

export interface Ingredient {
  id: string;
  n: string;
  q: string;
  c: number;
  w: number;
  k: number;
  p: number;
  f: number;
  o: number;
  fb: number;
  s: string;
  col?: string;
  v?: 1;
}

export interface IngredientGroup {
  g: string;
  cap: string;
  one?: boolean;
  items: Ingredient[];
}

export interface Condition {
  id: string;
  label: string;
  adj?: {
    carbPct?: number;
    fatPct?: number;
    gkgMin?: number;
    gkgCap?: number;
    kcalAdd?: number;
    proAdd?: number;
    avoid?: string[];
  };
  note?: [string, string];
  solo?: boolean;
}

export interface ConditionGroup {
  g: string;
  items: Condition[];
}

export interface Allergen {
  id: string;
  label: string;
  sub?: string;
}

export interface AllergenGroup {
  g: string;
  items: Allergen[];
}

export interface Testimonial {
  quote: string;
  name: string;
  subtitle: string;
  initials: string;
  stars: number;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface GapItem {
  title: string;
  value: string;
  pct: number;
  colour: string;
  rda?: number;
  note: string;
}

export interface VideoContent {
  youtubeId: string;
  file: string;
  poster: string;
  kick: string;
  title: string;
  blurb: string;
  runtime: string;
  credit: string;
}

export interface ShopInfo {
  phoneDisplay: string;
  phoneDial: string;
  whatsapp: string;
  email: string;
  addressLines: string[];
  fssai: string;
  legal: string;
  maplink: string;
}

export interface HourEntry {
  label: string;
  time: string;
  shut?: boolean;
}

export interface Targets {
  kcal: number;
  pro: number;
  carb: number;
  fat: number;
  rest: number;
  maintain: number;
  act: 'sed' | 'mod' | 'hvy';
  gkg: number;
  rdaProtein: number;
  bmi: number;
  conds: string[];
  sex: 'm' | 'f';
  wt: number;
  fibre: number;
  goal: 'lose' | 'maintain' | 'gain';
  capped: boolean;
  kcalAdd: number;
}

export interface Profile {
  age: number | null;
  sex: 'm' | 'f' | null;
  wt: number | null;
  ht: number | null;
  act: 'sed' | 'mod' | 'hvy' | null;
  goal: 'lose' | 'maintain' | 'gain';
  conds: string[];
  allg: string[];
}

export interface CartItem {
  key: string;
  name: string;
  price: number;
  kcal: number;
  pro: number;
  fibre?: number;
  slot: string;
  custom?: boolean;
  qty: number;
}

export interface SavedMeal {
  id: string;
  name: string;
  items: string[];
  ids: string[];
  kcal: number;
  pro: number;
  carb: number;
  fat: number;
  fibre: number;
  oil: number;
  cost: number;
  wt: number;
}

export interface PlanEntry {
  type: 'dish' | 'meal';
  id: string;
}

export interface DayPlan {
  breakfast: PlanEntry | null;
  lunch: PlanEntry | null;
  dinner: PlanEntry | null;
}

export type PanelId =
  | 'home'
  | 'calc'
  | 'menu'
  | 'build'
  | 'you'
  | 'learn'
  | 'plans'
  | 'dine'
  | 'talk';
