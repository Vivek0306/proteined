'use client';

import { useStore, MENU } from '@/lib/store';
import { CAT_TINT } from '@/lib/content';
import { density } from '@/lib/utils-content';
import DishCard from '@/components/DishCard';
import { useMemo } from 'react';

export default function MenuPanel() {
  const { panel, filter, setFilter, smart, toggleSmart, q, setQ, sort, setSort, profile, saved } = useStore();
  if (panel !== 'menu') return null;

  const cats = ['All', ...Array.from(new Set(MENU.map((m) => m.cat)))];

  const visible = useMemo(() => {
    let list = filter === 'All' ? MENU.slice() : MENU.filter((m) => m.cat === filter);
    if (q) {
      const ql = q.toLowerCase();
      list = list.filter((m) => (m.n + ' ' + m.d + ' ' + m.cat + ' ' + m.ing.map((i) => i[0]).join(' ')).toLowerCase().includes(ql));
    }
    if (smart.has('veg')) list = list.filter((m) => m.veg);
    if (smart.has('hi')) list = list.filter((m) => m.pro >= 30);
    if (smart.has('lo')) list = list.filter((m) => m.kcal < 400);
    if (smart.has('oil')) list = list.filter((m) => m.oil <= 5);
    if (smart.has('dense')) list = list.filter((m) => density(m) >= 7);
    if (smart.has('saved')) list = list.filter((m) => saved.has(m.id));
    const s = sort;
    if (s === 'pro') list.sort((a, b) => b.pro - a.pro);
    if (s === 'dens') list.sort((a, b) => density(b) - density(a));
    if (s === 'kcal') list.sort((a, b) => a.kcal - b.kcal);
    if (s === 'price') list.sort((a, b) => a.p - b.p);
    if (s === 'oil') list.sort((a, b) => a.oil - b.oil);
    return list;
  }, [filter, q, sort, smart, profile.allg, saved]);

  return (
    <section className="panel on" id="p-menu">
      <div className="eyebrow">Standard menu</div>
      <h2 className="sec-h">Everything, with the numbers on it</h2>
      <p className="sub">
        Tap any dish for its full nutrition label, ingredient quantities and allergens. Veg swaps — paneer, tofu or soya — are available on every chicken dish at the same price.
      </p>

      <div className="toolbar">
        <div className="tb-sec">
          <div className="tb-row">
            <div className="search">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /></svg>
              <input
                type="search"
                placeholder='Search dishes or ingredients — try "kimchi" or "tzatziki"'
                aria-label="Search the menu"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort dishes">
              <option value="default">Sort: menu order</option>
              <option value="pro">Most protein first</option>
              <option value="dens">Best protein per calorie</option>
              <option value="kcal">Fewest calories first</option>
              <option value="price">Cheapest first</option>
              <option value="oil">Least added oil</option>
            </select>
          </div>
        </div>
        <div className="tb-sec">
          <span className="label">Category</span>
          <div className="chips">
            {cats.map((c) => {
              const n = c === 'All' ? MENU.length : MENU.filter((m) => m.cat === c).length;
              const tint = CAT_TINT[c];
              return (
                <button
                  key={c}
                  className="chip"
                  aria-pressed={c === filter}
                  onClick={() => setFilter(c)}
                >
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
              { k: 'veg', label: 'Vegetarian', cls: 'smart' },
              { k: 'hi', label: '30 g+ protein', cls: 'smart' },
              { k: 'lo', label: 'Under 400 kcal', cls: 'smart' },
              { k: 'oil', label: '5 ml oil or less', cls: 'smart' },
              { k: 'dense', label: 'High protein density', cls: 'smart' },
            ].map((chip) => (
              <button
                key={chip.k}
                className={`chip ${chip.cls}`}
                aria-pressed={smart.has(chip.k)}
                onClick={() => toggleSmart(chip.k)}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="result-line">
        {visible.length === MENU.length
          ? `Showing all ${MENU.length} dishes`
          : `Showing ${visible.length} of ${MENU.length} dishes`}
      </div>
      <div className="grid">
        {visible.map((dish) => <DishCard key={dish.id} dish={dish} />)}
      </div>
      <p className="fineprint">
        Kcal and protein are as printed on the Proteined menu. Carbohydrate, fat, added-oil and portion-weight figures are kitchen estimates from standard recipe quantities and Indian Food Composition Tables values, for planning purposes. Dish artwork is illustrated placeholder work, replaceable with photography. Allergen flags are derived from the ingredient list and should be confirmed with our staff before ordering.
      </p>
    </section>
  );
}
