import { createClient } from "./server";
import { toDish, type MenuItemRow } from "../menu";
import type { AdminDish } from "../types";

export async function getAdminMenu(): Promise<AdminDish[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("menu_items")
    .select("*")
    .order("category", { ascending: true })
    .order("name", { ascending: true });

  if (error) {
    console.error(
      "Failed to fetch admin menu:",
      error
    );

    throw new Error(
      "Failed to fetch admin menu"
    );
  }

  return (data as MenuItemRow[]).map(toDish);
}