'use client';

import { createContext, useContext, useState, useCallback, useRef, type ReactNode } from 'react';
import type { Dish, Targets, Profile, CartItem, SavedMeal, DayPlan, PanelId } from './types';
import { MENU } from './menu-data';
import { ING } from './ingredient-data';
import { CONDITION_MAP } from './conditions';
import { REF_DAY, ACT_MULT, REF, MEALSLOTS } from './content';
import { allergensFor, avoidsFor, fibreOf, slotFor, bmiBand, density } from './utils-content';

export interface BuildTotals {
  c: number; w: number; k: number; p: number; f: number; o: number; fb: number;
  carb: number; n: number; names: string[];
}

interface Store {
  panel: PanelId;
  go: (id: PanelId) => void;

  targets: Targets | null;
  profile: Profile;
  setProfile: (p: Partial<Profile>) => void;
  calculate: (age: number, wt: number, ht: number, sex: 'm' | 'f', act: 'sed' | 'mod' | 'hvy', goal: 'lose' | 'maintain' | 'gain') => void;
  recalcFromProfile: () => void;

  cart: CartItem[];
  addToCart: (it: Omit<CartItem, 'qty'>) => void;
  cartSum: (f: (i: CartItem) => number) => number;
  changeQty: (i: number, d: number) => void;
  removeFromCart: (i: number) => void;
  clearCart: () => void;

  build: Record<string, boolean>;
  lastAdded: string | null;
  toggleIngredient: (id: string, one: boolean) => void;
  clearBuild: () => void;

  saved: Set<string>;
  toggleSave: (id: string) => void;

  savedMeals: SavedMeal[];
  saveMeal: (name: string, totals: BuildTotals, ids: string[]) => void;
  deleteMeal: (id: string) => void;
  loadMeal: (id: string) => void;

  filter: string;
  setFilter: (c: string) => void;
  smart: Set<string>;
  toggleSmart: (k: string) => void;
  q: string;
  setQ: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  compare: string[];
  addCompare: (id: string) => void;
  clearCompare: () => void;

  plan: Record<string, DayPlan>;
  setPlanSlot: (day: string, slot: string, entry: { type: 'dish' | 'meal'; id: string } | null) => void;
  copyMonday: () => void;
  clearPlan: () => void;
  fillPlan: () => void;

  sub: { meals: string[]; days: number; dur: string };
  toggleSubMeal: (id: string) => void;
  setSubDays: (n: number) => void;
  setSubDur: (v: string) => void;

  fb: { rates: Record<string, number>; fix: Set<string> };
  setFbRate: (key: string, n: number) => void;
  toggleFbFix: (k: string) => void;
  clearFb: () => void;

  densCat: string;
  setDensCat: (v: string) => void;

  toast: (msg: string) => void;
  toastMsg: string;
  toastVisible: boolean;

  openDishId: string | null;
  setOpenDishId: (id: string | null) => void;
  openGlossKey: string | null;
  setOpenGlossKey: (key: string | null) => void;
  openModal: string | null;
  setOpenModal: (id: string | null) => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;

  pickTarget: { day: string; slot: string } | null;
  setPickTarget: (t: { day: string; slot: string } | null) => void;

  menu: Dish[];
  setMenu: (m: Dish[]) => void;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('useStore outside provider');
  return c;
};

const emptyPlan = (): Record<string, DayPlan> =>
  Object.fromEntries(
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((d) => [
      d, { breakfast: null, lunch: null, dinner: null },
    ]),
  );

export function StoreProvider({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<PanelId>('home');
  const [targets, setTargets] = useState<Targets | null>(null);
  const [profile, setProfileState] = useState<Profile>({
    age: null, sex: null, wt: null, ht: null, act: null, goal: 'maintain', conds: [], allg: [],
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [build, setBuild] = useState<Record<string, boolean>>({});
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [savedMeals, setSavedMeals] = useState<SavedMeal[]>([]);
  const [filter, setFilter] = useState('All');
  const [smart, setSmart] = useState<Set<string>>(new Set());
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('default');
  const [compare, setCompare] = useState<string[]>([]);
  const [plan, setPlan] = useState<Record<string, DayPlan>>(emptyPlan);
  const [sub, setSub] = useState({ meals: ['lunch'], days: 5, dur: 'month' });
  const [fb, setFb] = useState<{ rates: Record<string, number>; fix: Set<string> }>({ rates: {}, fix: new Set() });
  const [densCat, setDensCat] = useState('All');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [openDishId, setOpenDishId] = useState<string | null>(null);
  const [openGlossKey, setOpenGlossKey] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pickTarget, setPickTarget] = useState<{ day: string; slot: string } | null>(null);
  const mealSeqRef = useRef(0);
  const [menu, setMenu] = useState<Dish[]>([]);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const go = useCallback((id: PanelId) => {
    setPanel(id);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const setProfile = useCallback((p: Partial<Profile>) => {
    setProfileState((prev) => ({ ...prev, ...p }));
  }, []);

  const runCalc = useCallback((quiet: boolean, p: Profile) => {
    const { age, wt, ht, act, sex, goal } = p;
    const conds = p.conds.filter((c) => c !== 'none');

    conds.forEach((id) => {
      const c = CONDITION_MAP[id];
      if (!c || !c.adj || !c.adj.avoid) return;
      c.adj.avoid.forEach((a: string) => {
        if (!p.allg.includes(a)) { p.allg.push(a); }
      });
    });

    const rest = Math.round(10 * wt! + 6.25 * ht! - 5 * age! + (sex === 'm' ? 5 : -161));
    let tdee = Math.round(rest * ACT_MULT[act!]);
    const maintain = tdee;

    if (goal === 'lose') {
      tdee = Math.max(tdee - 500, sex === 'm' ? 1500 : 1200);
    } else if (goal === 'gain') {
      tdee = tdee + 300;
    }

    let gkg = act === 'hvy' ? 1.8 : act === 'mod' ? 1.4 : 1.0;
    if (goal === 'gain' || goal === 'lose') gkg = Math.max(gkg, 1.6);
    let carbPct = 0.55, fatPct = 0.25, kcalAdd = 0, proAdd = 0, capped = false;

    conds.forEach((id) => {
      const a = (CONDITION_MAP[id] || {}).adj;
      if (!a) return;
      if (a.carbPct != null) carbPct = Math.min(carbPct, a.carbPct);
      if (a.fatPct != null) fatPct = a.fatPct;
      if (a.gkgMin != null) gkg = Math.max(gkg, a.gkgMin);
      if (a.kcalAdd) kcalAdd += a.kcalAdd;
      if (a.proAdd) proAdd += a.proAdd;
    });
    conds.forEach((id) => {
      const a = (CONDITION_MAP[id] || {}).adj;
      if (!a || a.gkgCap == null) return;
      gkg = Math.min(gkg, a.gkgCap); capped = true;
    });

    tdee += kcalAdd;
    const rdaProtein = Math.round(0.83 * wt!);
    const protein = Math.round(gkg * wt!) + proAdd;

    const proKcal = protein * 4;
    let carbG = Math.round((tdee * carbPct) / 4);
    let fatG = Math.round((tdee - proKcal - carbG * 4) / 9);
    const fatFloor = Math.round((tdee * 0.18) / 9);
    if (fatG < fatFloor) { fatG = fatFloor; carbG = Math.round((tdee - proKcal - fatG * 9) / 4); }

    const bmi = wt! / Math.pow(ht! / 100, 2);
    const fibre = Math.max(25, Math.round((tdee / 1000) * 14));

    setTargets({
      kcal: tdee, pro: protein, carb: carbG, fat: fatG, rest, maintain, act: act!, gkg,
      rdaProtein, bmi, conds, sex: sex!, wt: wt!, fibre, goal: goal!, capped, kcalAdd,
    });
    setProfileState({ ...p });
    if (!quiet) toast('Targets saved — the gauge and every dish now show your share');
  }, [toast]);

  const calculate = useCallback((age: number, wt: number, ht: number, sex: 'm' | 'f', act: 'sed' | 'mod' | 'hvy', goal: 'lose' | 'maintain' | 'gain') => {
    const p = { ...profile, age, wt, ht, sex, act, goal };
    setProfileState(p);
    runCalc(false, p);
  }, [profile, runCalc]);

  const recalcFromProfile = useCallback(() => {
    if (profile.wt) runCalc(true, profile);
  }, [profile, runCalc]);

  const addToCart = useCallback((it: Omit<CartItem, 'qty'>) => {
    setCart((prev) => {
      const found = it.key ? prev.find((c) => c.key === it.key) : null;
      if (found) {
        toast(`${it.name} — now ${found.qty + 1} in the cart`);
        return prev.map((c) => (c.key === it.key ? { ...c, qty: c.qty + 1 } : c));
      }
      toast(`${it.name} added`);
      return [...prev, { ...it, qty: 1 }];
    });
  }, [toast]);

  const cartSum = useCallback((f: (i: CartItem) => number) => cart.reduce((a, i) => a + f(i) * i.qty, 0), [cart]);

  const changeQty = useCallback((i: number, d: number) => {
    setCart((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], qty: next[i].qty + d };
      if (next[i].qty < 1) next.splice(i, 1);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((i: number) => {
    setCart((prev) => prev.filter((_, ix) => ix !== i));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleIngredient = useCallback((id: string, one: boolean) => {
    setBuild((prev) => {
      const next = { ...prev };
      if (one && !next[id]) ING[0].items.forEach((i) => delete next[i.id]);
      if (next[id]) { delete next[id]; }
      else { next[id] = true; }
      return next;
    });
    setLastAdded((prev) => {
      const cur = build[id];
      return cur ? (prev === id ? null : prev) : id;
    });
  }, [build]);

  const clearBuild = useCallback(() => {
    setBuild({});
    setLastAdded(null);
  }, []);

  const toggleSave = useCallback((id: string) => {
    const m = MENU.find((x) => x.id === id);
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast('Removed from your saved dishes'); }
      else { next.add(id); if (m) toast(`${m.n} saved to Your Space`); }
      return next;
    });
  }, [toast]);

  const saveMeal = useCallback((name: string, totals: BuildTotals, ids: string[]) => {
    const id = 'cm' + (++mealSeqRef.current);
    setSavedMeals((prev) => [...prev, {
      id, name, items: totals.names.slice(), ids,
      kcal: Math.round(totals.k), pro: +totals.p.toFixed(1), carb: totals.carb,
      fat: +totals.f.toFixed(1), fibre: +totals.fb.toFixed(1), oil: totals.o,
      cost: Math.round(totals.c), wt: Math.round(totals.w),
    }]);
    toast('Saved to Your Space');
  }, [toast]);

  const deleteMeal = useCallback((id: string) => {
    setSavedMeals((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const loadMeal = useCallback((id: string) => {
    const m = savedMeals.find((x) => x.id === id);
    if (!m) return;
    const b: Record<string, boolean> = {};
    m.ids.forEach((i) => (b[i] = true));
    setBuild(b);
    setLastAdded(null);
    toast('Loaded — change anything you like');
    go('build');
  }, [savedMeals, toast, go]);

  const toggleSmart = useCallback((k: string) => {
    setSmart((prev) => {
      const next = new Set(prev);
      next.has(k) ? next.delete(k) : next.add(k);
      return next;
    });
  }, []);

  const addCompare = useCallback((id: string) => {
    setCompare((prev) => {
      if (prev.includes(id)) { toast('Already in the comparison'); return prev; }
      const next = [...prev, id];
      if (next.length > 2) next.shift();
      return next;
    });
  }, [toast]);

  const clearCompare = useCallback(() => setCompare([]), []);

  const setPlanSlot = useCallback((day: string, slot: string, entry: { type: 'dish' | 'meal'; id: string } | null) => {
    setPlan((prev) => ({ ...prev, [day]: { ...prev[day], [slot]: entry } }));
  }, []);

  const copyMonday = useCallback(() => {
    setPlan((prev) => {
      const src = prev.Monday;
      const next = { ...prev };
      ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach((d) => {
        next[d] = { ...src };
      });
      return next;
    });
    toast('Monday copied across the week');
  }, [toast]);

  const clearPlan = useCallback(() => {
    setPlan(emptyPlan());
    toast('Week cleared');
  }, [toast]);

  const fillPlan = useCallback(() => {
    const savedList = [...saved].map((id) => MENU.find((m) => m.id === id)).filter(Boolean) as Dish[];
    if (!savedList.length) { toast('Save a few dishes first — the bookmark on any menu card'); return; }
    const brekkie = savedList.filter((m) => slotFor(m.cat) === 'Breakfast');
    const mains = savedList.filter((m) => slotFor(m.cat) !== 'Breakfast');
    let bi = 0, mi = 0, n = 0;
    setPlan((prev) => {
      const next = { ...prev };
      ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].forEach((d) => {
        MEALSLOTS.forEach(([k]) => {
          if (next[d][k as keyof DayPlan]) return;
          const pool = k === 'breakfast' ? (brekkie.length ? brekkie : savedList) : (mains.length ? mains : savedList);
          const m = k === 'breakfast' ? pool[bi++ % pool.length] : pool[mi++ % pool.length];
          next[d] = { ...next[d], [k]: { type: 'dish', id: m.id } };
          n++;
        });
      });
      return next;
    });
    toast(`${n} gaps filled from your saved dishes`);
  }, [saved, toast]);

  const toggleSubMeal = useCallback((id: string) => {
    setSub((prev) => {
      const meals = prev.meals.includes(id) ? prev.meals.filter((x) => x !== id) : [...prev.meals, id];
      return { ...prev, meals };
    });
  }, []);

  const setSubDays = useCallback((n: number) => setSub((prev) => ({ ...prev, days: n })), []);
  const setSubDur = useCallback((v: string) => setSub((prev) => ({ ...prev, dur: v })), []);

  const setFbRate = useCallback((key: string, n: number) => {
    setFb((prev) => ({ ...prev, rates: { ...prev.rates, [key]: n } }));
  }, []);
  const toggleFbFix = useCallback((k: string) => {
    setFb((prev) => {
      const fix = new Set(prev.fix);
      fix.has(k) ? fix.delete(k) : fix.add(k);
      return { ...prev, fix };
    });
  }, []);
  const clearFb = useCallback(() => setFb({ rates: {}, fix: new Set() }), []);

  const value: Store = {
    panel, go,
    targets, profile, setProfile, calculate, recalcFromProfile,
    cart, addToCart, cartSum, changeQty, removeFromCart, clearCart,
    build, lastAdded, toggleIngredient, clearBuild,
    saved, toggleSave,
    savedMeals, saveMeal, deleteMeal, loadMeal,
    filter, setFilter, smart, toggleSmart, q, setQ, sort, setSort, compare, addCompare, clearCompare,
    plan, setPlanSlot, copyMonday, clearPlan, fillPlan,
    sub, toggleSubMeal, setSubDays, setSubDur,
    fb, setFbRate, toggleFbFix, clearFb,
    densCat, setDensCat,
    toast, toastMsg, toastVisible,
    openDishId, setOpenDishId, openGlossKey, setOpenGlossKey, openModal, setOpenModal, drawerOpen, setDrawerOpen,
    pickTarget, setPickTarget,
    menu, setMenu,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const refDay = (targets: Targets | null) => targets || REF_DAY;

export const activeAllergens = (allg: string[]) => allg.filter((a) => !a.startsWith('other:'));

export const dishBlocked = (m: Dish, allg: string[]): string[] => {
  const mine = activeAllergens(allg);
  if (!mine.length) return [];
  const has = avoidsFor(m);
  return mine.filter((a) => has.includes(a));
};

export { MENU, ING, CONDITION_MAP, REF, fibreOf, allergensFor, bmiBand, density };
