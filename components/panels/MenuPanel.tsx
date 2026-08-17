"use client";

import { useStore } from "@/lib/store";
import { CAT_TINT } from "@/lib/content";
import { density } from "@/lib/utils-content";
import DishCard from "@/components/DishCard";
import { createClient } from "@/lib/supabase/client";
import { toDish, type MenuItemRow } from "@/lib/menu";
import { useEffect, useMemo, useState } from "react";

export default function MenuPanel() {
  const { panel, filter, setFilter, smart, toggleSmart, q, setQ, sort, setSort, profile, saved, menu, setMenu } = useStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMenu() {
      const supabase = createClient();
      const { data, error } = await supabase.from("menu_items").select("*").eq("is_available", true).order("created_at", { ascending: true });

      if (error) {
        console.error("Failed to load menu:", error);
        setError("Unable to load the menu right now.");
        setLoading(false);
        return;
      }

      setMenu((data as MenuItemRow[]).map(toDish));
      setLoading(false);
    }

    loadMenu();
  }, []);

  const cats = useMemo(() => ["All", ...Array.from(new Set(menu.map((m) => m.cat)))], [menu]);

  const derived = useMemo(() => {
    if (!menu.length) return { maxDensity: 1, topProId: undefined, topDensityId: undefined, topLightId: undefined };

    const topPro = menu.reduce((best, m) => m.pro > best.pro ? m : best, menu[0]);
    const topDensity = menu.reduce((best, m) => density(m) > density(best) ? m : best, menu[0]);
    const topLight = menu.reduce((best, m) => m.kcal < best.kcal ? m : best, menu[0]);

    return {
      maxDensity: Math.max(...menu.map(density)),
      topProId: topPro.id,
      topDensityId: topDensity.id,
      topLightId: topLight.id,
    };
  }, [menu]);

  const visible = useMemo(() => {
    let list = filter === "All" ? menu.slice() : menu.filter((m) => m.cat === filter);

    if (q) {
      const ql = q.toLowerCase();
      list = list.filter((m) => (m.n + " " + m.d + " " + m.cat + " " + m.ing.map((i) => i[0]).join(" ")).toLowerCase().includes(ql));
    }

    if (smart.has("veg")) list = list.filter((m) => m.veg);
    if (smart.has("hi")) list = list.filter((m) => m.pro >= 30);
    if (smart.has("lo")) list = list.filter((m) => m.kcal < 400);
    if (smart.has("oil")) list = list.filter((m) => m.oil <= 5);
    if (smart.has("dense")) list = list.filter((m) => density(m) >= 7);
    if (smart.has("saved")) list = list.filter((m) => saved.has(m.id));

    if (sort === "pro") list.sort((a, b) => b.pro - a.pro);
    if (sort === "dens") list.sort((a, b) => density(b) - density(a));
    if (sort === "kcal") list.sort((a, b) => a.kcal - b.kcal);
    if (sort === "price") list.sort((a, b) => a.p - b.p);
    if (sort === "oil") list.sort((a, b) => a.oil - b.oil);

    return list;
  }, [menu, filter, q, sort, smart, profile.allg, saved]);

  if (panel !== "menu") return null;

  return (
    <section className="panel on" id="p-menu">
      <div className="eyebrow">Standard menu</div>
      <h2 className="sec-h">Everything, with the numbers on it</h2>
      <p className="sub">Tap any dish for its full nutrition label, ingredient quantities and allergens. Veg swaps — paneer, tofu or soya — are available on every chicken dish at the same price.</p>

      {loading ? (
        <div className="py-16 text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-black" />
          <p className="text-sm text-gray-500">Loading menu...</p>
        </div>
      ) : error ? (
        <div className="py-16 text-center">
          <p className="text-sm font-medium text-red-600">{error}</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-4 rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white">Try again</button>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <div className="tb-sec">
              <div className="tb-row">
                <div className="search">
                  <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /></svg>
                  <input type="search" placeholder='Search dishes or ingredients — try "kimchi" or "tzatziki"' aria-label="Search the menu" value={q} onChange={(e) => setQ(e.target.value)} />
                </div>
                <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort dishes">
                  <option value="default">Sort: menu order</option>
                  <option value="pro">Most protein first</option>
                  <option value="dens">Best protein per calorie</option>
                  <option value="kcal">Fewest calories first</option>
                  <option value="price">Cheapest first</option>
                </select>
              </div>
            </div>

            <div className="tb-sec">
              <span className="label">Category</span>
              <div className="chips">
                {cats.map((c) => {
                  const n = c === "All" ? menu.length : menu.filter((m) => m.cat === c).length;
                  const tint = CAT_TINT[c];

                  return (
                    <button key={c} className="chip" aria-pressed={c === filter} onClick={() => setFilter(c)}>
                      {tint && <i style={{ background: tint }} />}
                      {c}<span className="n">{n}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="tb-sec">
              <span className="label">Narrow it down</span>
              <div className="chips">
                {[
                  { k: "veg", label: "Vegetarian" },
                  { k: "hi", label: "30 g+ protein" },
                  { k: "lo", label: "Under 400 kcal" },
                  { k: "oil", label: "5 ml oil or less" },
                  { k: "dense", label: "High protein density" },
                ].map((chip) => (
                  <button key={chip.k} className="chip smart" aria-pressed={smart.has(chip.k)} onClick={() => toggleSmart(chip.k)}>
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="result-line">
            {visible.length === menu.length ? `Showing all ${menu.length} dishes` : `Showing ${visible.length} of ${menu.length} dishes`}
          </div>

          {visible.length > 0 ? (
            <div className="grid">
              {visible.map((dish) => (
                <DishCard key={dish.id} dish={dish} maxDensity={derived.maxDensity} topProId={derived.topProId} topDensityId={derived.topDensityId} topLightId={derived.topLightId} />
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-sm font-medium text-gray-700">No dishes found.</p>
              <p className="mt-1 text-sm text-gray-400">Try changing your search or filters.</p>
            </div>
          )}

          <p className="fineprint">Kcal and protein are as printed on the Proteined menu. Carbohydrate, fat, added-oil and portion-weight figures are kitchen estimates from standard recipe quantities and Indian Food Composition Tables values, for planning purposes. Dish artwork is illustrated placeholder work, replaceable with photography. Allergen flags are derived from the ingredient list and should be confirmed with our staff before ordering.</p>
        </>
      )}
    </section>
  );
}