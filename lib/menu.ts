import type { AdminDish } from "./types";

export interface MenuItemRow {
  id: string;

  category: string;
  icon: string;
  name: string;

  price: number;

  calories: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
  oil: number | null;
  weight: number | null;

  is_vegetarian: boolean;

  description: string;

  ingredients: unknown;

  image_url: string | null;

  is_available: boolean;

  created_at: string;
  updated_at: string;

  allergens: string[];
}


export function toDish(row: MenuItemRow): AdminDish {
  const ingredients: [string, string][] =
    Array.isArray(row.ingredients)
      ? row.ingredients.filter(
          (item): item is [string, string] =>
            Array.isArray(item) &&
            item.length === 2 &&
            typeof item[0] === "string" &&
            typeof item[1] === "string"
        )
      : [];

  return {
    id: row.id,
    cat: row.category,
    ic: row.icon,
    n: row.name,
    p: Number(row.price),
    kcal: row.calories ?? 0,
    pro: row.protein ?? 0,
    carb: row.carbs ?? 0,
    fat: row.fat ?? 0,
    oil: row.oil ?? 0,
    wt: row.weight ?? 0,

    veg: row.is_vegetarian ? 1 : 0,

    d: row.description,

    ing: ingredients,

    allergens: row.allergens ?? [],

    ...(row.image_url
      ? { img: row.image_url }
      : {}),

    is_available: row.is_available,
  };
}