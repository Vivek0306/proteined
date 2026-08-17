import type { AdminDish } from "./types";

export interface MenuItemRow {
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
  veg: boolean;
  d: string;
  ing: unknown;
  img: string | null;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export function toDish(row: MenuItemRow): AdminDish {
  const ingredients: [string, string][] = Array.isArray(row.ing)
    ? row.ing.filter(
        (item): item is [string, string] =>
          Array.isArray(item) &&
          item.length === 2 &&
          typeof item[0] === "string" &&
          typeof item[1] === "string"
      )
    : [];

  return {
    id: row.id,
    cat: row.cat,
    ic: row.ic,
    n: row.n,
    p: Number(row.p),
    kcal: Number(row.kcal),
    pro: Number(row.pro),
    carb: Number(row.carb),
    fat: Number(row.fat),
    oil: Number(row.oil),
    wt: Number(row.wt),
    veg: row.veg ? 1 : 0,
    d: row.d,
    ing: ingredients,
    ...(row.img ? { img: row.img } : {}),
    is_available: row.is_available,
  };
}