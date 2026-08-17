'use client';

import { useStore, MENU } from '@/lib/store';
import { artFor } from '@/lib/art';
import { density, densityLabel, esc, pct } from '@/lib/utils-content';
import { dishBlocked } from '@/lib/store';
import { CAT_TINT, computeDerived } from '@/lib/content';
import type { Dish } from '@/lib/types';

const { MAXDENS, TOP_PRO, TOP_DENS, TOP_LIGHT } = computeDerived(MENU);
const BOOKMARK = '<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>';

export function flagsFor(m: Dish, allg: string[]): [string, string][] {
  const out: [string, string][] = [];
  const bad = dishBlocked(m, allg);
  if (bad.length) out.push(['Contains ' + bad[0].toLowerCase(), 'stop']);
  if (m.id === TOP_PRO) out.push(['Most protein', '']);
  if (m.id === TOP_DENS) out.push(['Best per calorie', 'warm']);
  if (m.id === TOP_LIGHT) out.push(['Lightest', 'warm']);
  if (out.length < 2 && m.pro >= 31) out.push(['31 g+ protein', '']);
  if (out.length < 2 && m.oil <= 5) out.push(['Low oil', 'warm']);
  if (out.length < 2 && m.kcal < 400) out.push(['Under 400', 'warm']);
  return out.slice(0, 2);
}

export default function DishCard({ dish, flagOverride }: { dish: Dish; flagOverride?: string }) {
  const { targets, saved, toggleSave, addToCart, setOpenDishId, setOpenModal, profile } = useStore();
  const d = density(dish);
  const dpct = Math.min(100, (d / MAXDENS) * 100);
  const fl = flagOverride ? [[flagOverride, 'warm'] as [string, string]] : flagsFor(dish, profile.allg);
  const share = targets ? pct(dish.pro, targets.pro) : null;
  const bad = dishBlocked(dish, profile.allg);
  const isSaved = saved.has(dish.id);

  const open = () => { setOpenDishId(dish.id); setOpenModal('dish'); };
  const slotLabel = (dish.cat === 'Oat bowls' || dish.cat === 'French toast') ? 'Breakfast' : 'Lunch or dinner';

  return (
    <article
      className={`dish${bad.length ? ' blocked' : ''}`}
      tabIndex={0}
      role="button"
      aria-label={`${dish.n} — open nutrition details`}
      onClick={open}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }}
    >
      <div className="art">
        <div dangerouslySetInnerHTML={{ __html: artFor(dish) }} />
        <span className="cat-tab" style={{ background: CAT_TINT[dish.cat] || '#fff' }}>{dish.cat}</span>
        <span className={`diet${dish.veg ? '' : ' nonveg'}`} title={dish.veg ? 'Vegetarian' : 'Non-vegetarian'}><i /></span>
        <span className="flags">{fl.map((f) => <span key={f[0]} className={`flag ${f[1]}`}>{f[0]}</span>)}</span>
      </div>
      <div className="dish-b">
        <h3>{dish.n}</h3>
        <p className="desc">{dish.d}</p>
        <div className="nutbox">
          <div className="nb-h">
            <span className="label">Per portion</span>
            <span className="label">{dish.wt} g</span>
          </div>
          <div className="nutgrid">
            <div className="p"><b>{dish.pro}</b><span>Protein g</span></div>
            <div><b>{dish.kcal}</b><span>Kcal</span></div>
            <div className="c"><b>{dish.carb}</b><span>Carb g</span></div>
            <div className="f"><b>{dish.fat}</b><span>Fat g</span></div>
          </div>
          <div className="dens">
            <div className="dens-t">
              <span className="label">Protein density</span>
              <b className="num">{d.toFixed(1)} g/100 kcal · {densityLabel(d)}</b>
            </div>
            <div className="dens-track">
              <i style={{ width: `${dpct}%` }} />
              <span className="mk" style={{ left: `${Math.min(100, (8 / MAXDENS) * 100)}%` }} />
            </div>
          </div>
        </div>
        <div className="tags">
          {bad.length > 0 && <span className="tag alert">Contains {bad.map((b) => b.toLowerCase()).join(', ')}</span>}
          {share !== null && <span className="tag warm">{share}% of your daily protein</span>}
        </div>
        <div className="dish-f">
          <span className="price">₹{dish.p}</span>
          <span className="grp">
            <button
              className="iconbtn"
              aria-pressed={isSaved}
              aria-label={isSaved ? 'Saved — tap to remove' : `Save ${dish.n}`}
              title={isSaved ? 'Saved' : 'Save for later'}
              onClick={(e) => { e.stopPropagation(); toggleSave(dish.id); }}
              dangerouslySetInnerHTML={{ __html: BOOKMARK }}
            />
            <button className="btn line sm" onClick={(e) => { e.stopPropagation(); open(); }}>Details</button>
            {/* <button className="btn sm" onClick={(e) => { e.stopPropagation(); addToCart({ key: 'd:' + dish.id, name: dish.n, price: dish.p, kcal: dish.kcal, pro: dish.pro, fibre: Math.round(dish.carb * 0.14), slot: slotLabel }); }}>Add</button> */}
          </span>
        </div>
      </div>
    </article>
  );
}
