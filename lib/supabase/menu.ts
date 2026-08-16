import { createClient } from "./server";
import { toDish, type MenuItemRow } from "../menu";
import type { Dish } from "../types";

export async function getMenu(): Promise<Dish[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("is_available", true)


  if (error) {
    console.error("Failed to fetch menu:", error);
    throw new Error("Failed to fetch menu");
  }

  return (data as MenuItemRow[]).map(toDish);
}