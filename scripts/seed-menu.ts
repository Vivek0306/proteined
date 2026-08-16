import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import { MENU } from "../lib/menu-data";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
}

if (!serviceRoleKey) {
  throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");
}

const supabase = createClient(
  supabaseUrl,
  serviceRoleKey,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

async function seedMenu() {
  console.log(`Preparing ${MENU.length} menu items...`);

  const rows = MENU.map((dish) => ({
    id: dish.id,
    cat: dish.cat,
    ic: dish.ic,
    n: dish.n,
    p: dish.p,
    kcal: dish.kcal,
    pro: dish.pro,
    carb: dish.carb,
    fat: dish.fat,
    oil: dish.oil,
    wt: dish.wt,

    // Current application uses 0 | 1.
    // Database uses boolean.
    veg: dish.veg === 1,

    d: dish.d,

    // Preserve the existing [name, quantity][] structure.
    ing: dish.ing,

    img: dish.img ?? null,

    // Existing dishes should be visible immediately.
    is_available: true,
  }));

  const { data, error } = await supabase
    .from("menu_items")
    .upsert(rows, {
      onConflict: "id",
    })
    .select("id, n");

  if (error) {
    console.error("Failed to seed menu:");
    console.error(error);
    process.exit(1);
  }

  console.log(`Successfully seeded ${data.length} menu items.`);

  data.forEach((dish) => {
    console.log(`✓ ${dish.id} - ${dish.n}`);
  });
}

seedMenu();