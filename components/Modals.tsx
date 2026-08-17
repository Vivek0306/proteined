'use client';

import { useStore } from '@/lib/store';
import { artFor } from '@/lib/art';
import { GLOSS, VIDEO, CAT_TINT, REF, ACT_LABEL, GOAL_LABEL } from '@/lib/content';
import { density, densityLabel, allergensFor, fibreOf, esc, rupee, pct, clamp, bmiBand, slotFor } from '@/lib/utils-content';
import { refDay, dishBlocked } from '@/lib/store';
import type { Dish } from "@/lib/types";
import { useEffect } from 'react';

export default function Modals() {
  const {
    openModal, setOpenModal, openDishId, setOpenDishId, openGlossKey, setOpenGlossKey,
    targets, saved, toggleSave, addToCart, compare, addCompare, clearCompare, profile, menu
  } = useStore();

  const close = () => {
    setOpenModal(null);
    setOpenDishId(null);
    setOpenGlossKey(null);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const dish = openDishId ? menu.find((m) => m.id === openDishId) : null;
  const gloss = openGlossKey ? GLOSS[openGlossKey] : null;
  const isDishModal = openModal === 'dish' && !!dish;
  const isGlossModal = openModal === 'gloss' && !!gloss;
  const isCmpModal = openModal === 'cmp';
  const isDoneModal = openModal === 'done';
  const isFbModal = openModal === 'fb';
  const isVidModal = openModal === 'vid';

  const scrimOn = isDishModal || isGlossModal || isCmpModal || isDoneModal || isFbModal || isVidModal;

  return (
    <>
      <div className={`scrim${scrimOn ? ' on' : ''}`} onClick={close} />

      {isDishModal && dish && (
        <DishModal dish={dish} targets={targets} saved={saved} onClose={close}
          onAdd={() => { addToCart({ key: 'd:' + dish.id, name: dish.n, price: dish.p, kcal: dish.kcal, pro: dish.pro, fibre: fibreOf(dish), slot: slotFor(dish.cat) }); close(); }}
          onSave={() => toggleSave(dish.id)}
          onCompare={() => { addCompare(dish.id); close(); }}
          profile={profile}
        />
      )}

      {isGlossModal && gloss && (
        <div className="modal slim on" role="dialog" aria-modal="true">
          <div className="m-head">
            <div>
              <div className="kick">Nutrition note</div>
              <h3>{gloss.t}</h3>
            </div>
            <button className="x" onClick={close} aria-label="Close">&times;</button>
          </div>
          <div className="m-body" dangerouslySetInnerHTML={{ __html: gloss.b }} />
          <div className="m-foot">
            <button className="btn sm" onClick={close} style={{ marginLeft: 'auto' }}>Got it</button>
          </div>
        </div>
      )}

      {isCmpModal && compare.length >= 2 && (
        <CompareModal ids={compare} onClose={close} onClear={() => { clearCompare(); }} menu={menu} />
      )}

      {isDoneModal && (
        <div className="modal slim on" role="dialog" aria-modal="true">
          <div className="m-head">
            <div>
              <div className="kick">Hooray!</div>
              <h3>Order placed</h3>
            </div>
            <button className="x" onClick={close} aria-label="Close">&times;</button>
          </div>
          <div className="m-body">
            <p>Thanks — your order has been placed on WhatsApp. We will reach out to you soon!</p>
          </div>
          <div className="m-foot">
            <button className="btn sm" onClick={close} style={{ marginLeft: 'auto' }}>Done</button>
          </div>
        </div>
      )}

      {isFbModal && <FbModal onClose={close} />}

      {isVidModal && (
        <div className="modal wide on" role="dialog" aria-modal="true">
          <div className="m-head">
            <div>
              <div className="kick">{VIDEO.kick}</div>
              <h3>{VIDEO.title}</h3>
            </div>
            <button className="x" onClick={close} aria-label="Close">&times;</button>
          </div>
          <div className="m-body" style={{ padding: 0 }}>
            <div className="vframe">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${VIDEO.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={VIDEO.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <div className="m-foot">
            <span className="label">{VIDEO.credit}</span>
            <a className="btn line sm" href={`https://www.youtube.com/watch?v=${VIDEO.youtubeId}`} target="_blank" rel="noopener" style={{ marginLeft: 'auto' }}>Open on YouTube</a>
          </div>
        </div>
      )}
    </>
  );
}

function DishModal({ dish, targets, saved, onClose, onAdd, onSave, onCompare, profile }: any) {
  const ref = refDay(targets);
  const refLabel = targets ? 'of your daily target' : 'of a 2,000 kcal reference day';
  const d = density(dish);
  const al = dish.allergens ?? [];
  const bad = dishBlocked(dish, profile.allg);
  const per100 = (k: number) => (k / dish.wt) * 100;
  const fibreEst = fibreOf(dish);
  const isSaved = saved.has(dish.id);

  const line = (name: string, val: number, unit: string, against: number | null, colour: string | null = null) => {
    const p = against ? Math.round((val / against) * 100) : null;
    return `<div class="mline">
      <div class="mline-t">
        ${colour ? `<i style="width:11px;height:11px;border-radius:3px;background:${colour};flex:none"></i>` : ''}
        <span style="flex:1">${name}</span>
        <b class="num">${val}${unit}</b>
        <span class="num" style="min-width:46px;text-align:right;color:var(--muted);font-size:12.5px">${p !== null ? p + '%' : ''}</span>
      </div>
      ${p !== null ? `<div class="mbar"><i style="width:${Math.min(100, p)}%;background:${colour || 'var(--brand-3)'}"></i></div>` : ''}
    </div>`;
  };

  const body = `
    ${bad.length ? `<div class="box" style="border-color:#EFCDC2;background:var(--fat-soft);margin-bottom:18px"><div class="box-b tight" style="font-size:14px;color:#8E3F28">
      <b>On your avoid list:</b> this dish contains ${bad.map((b: string) => b.toLowerCase()).join(', ')}. Our kitchen is shared, so please talk to us before ordering.</div></div>` : ''}
    <div class="m-cols">
      <div>
        <div class="art" style="border-radius:var(--r);border:1px solid var(--line);margin-bottom:18px;aspect-ratio:4/2.2">${artFor(dish)}</div>
        <p style="font-size:15px;color:var(--ink-2);margin-bottom:18px">${esc(dish.d)}</p>
        <div class="blocktitle">Nutrition label · per portion</div>
        <div class="nlabel">
          <div class="nh"><b>${esc(dish.n)}</b><span class="label" style="display:block;margin-top:3px">Portion ${dish.wt} g · ${dish.cat}</span></div>
          <div style="padding:6px 18px 16px">
            ${line('Energy', dish.kcal, ' kcal', ref.kcal, null)}
            ${line('Protein', dish.pro, ' g', ref.pro, 'var(--pro)')}
            ${line('Carbohydrate', dish.carb, ' g', ref.carb, 'var(--carb)')}
            ${line('Fat', dish.fat, ' g', ref.fat, 'var(--fat)')}
            <!-- ${line('Fibre (estimated)', fibreEst, ' g', ref.fibre, 'var(--fib)')} -->
            <!-- ${line('Added cooking oil', dish.oil, ' ml', 15, 'var(--oil)')} -->
            <div class="mline"><div class="mline-t">
              <span style="flex:1">Protein density</span>
              <b class="num">${d.toFixed(1)} g/100 kcal</b>
              <span style="min-width:46px;text-align:right;color:var(--muted);font-size:12.5px">${densityLabel(d)}</span>
            </div></div>
          </div>
        </div>
        <p class="fineprint">Percentages are ${refLabel}. Macros are estimated based on the portion sizes used in the recipe.</p>
      </div>
      <div>
        ${dish.ing.length ? `
          <div class="blocktitle">What is in it</div>
        <table class="ing-table">
          <thead><tr><th>Ingredient</th><th>Quantity</th></tr></thead>
          <tbody>
            ${dish.ing.map((i: [string, string]) => `<tr><td>${esc(i[0])}</td><td>${esc(i[1])}</td></tr>`).join('')}
            <tr><td><b>Portion weight</b></td><td><b>${dish.wt} g</b></td></tr>
          </tbody>
        </table>
        <div class="blocktitle" style="margin-top:22px">Per 100 g</div>
        <div class="subgrid">
          <div class="subbox"><span class="label">Energy</span><span class="v">${per100(dish.kcal).toFixed(0)} kcal</span></div>
          <div class="subbox"><span class="label">Protein</span><span class="v">${per100(dish.pro).toFixed(1)} g</span></div>
          <div class="subbox"><span class="label">Carbohydrate</span><span class="v">${per100(dish.carb).toFixed(1)} g</span></div>
          <div class="subbox"><span class="label">Fat</span><span class="v">${per100(dish.fat).toFixed(1)} g</span></div>
        </div>
          
          ` : ``}
        
        <div class="blocktitle" style="margin-top:22px">Allergens</div>
        <div class="tags">
          ${al.length ? al.map((a: string) => `<span class="tag ${bad.includes(a) ? 'alert' : 'flat'}">${a}</span>`).join('') : '<span class="tag">None flagged</span>'}
          ${bad.filter((a: string) => !al.includes(a)).map((a: string) => `<span class="tag alert">${a} — on your list</span>`).join('')}
        </div>
        <p class="fineprint">Derived from the ingredient list. Our kitchen is shared, so cross-contact is possible — please tell us about any allergy when you order.</p>
        <div class="blocktitle" style="margin-top:22px">How it fits</div>
        <div class="tags">
          <span class="tag ${dish.pro >= 30 ? '' : 'plain'}">${dish.pro} g protein</span>
          <span class="tag ${dish.kcal < 400 ? '' : 'plain'}">${dish.kcal} kcal</span>
          <!-- <span class="tag ${dish.oil <= 5 ? '' : (dish.oil > 10 ? 'warn' : 'plain')}">${dish.oil} ml oil</span> -->
          <span class="tag plain">${slotFor(dish.cat)}</span>
          <span class="tag ${dish.veg ? '' : 'plain'}">${dish.veg ? 'Vegetarian' : 'Contains chicken, fish or egg'}</span>
        </div>
        ${targets ? `<div class="box tint" style="margin-top:16px"><div class="box-b tight" style="font-size:14px;color:var(--brand)">
            Against your day this covers <b class="num">${pct(dish.kcal, targets.kcal)}%</b> of energy and <b class="num">${pct(dish.pro, targets.pro)}%</b> of protein.</div></div>`
          : `<div class="box tint" style="margin-top:16px"><div class="box-b tight" style="font-size:14px;color:var(--brand)">
            Set your daily targets to see what share of your day this covers.</div></div>`}
      </div>
    </div>`;

  return (
    <div className="modal wide on" role="dialog" aria-modal="true">
      <div className="m-head">
        <div>
          <div className="kick">{dish.cat} · {dish.veg ? 'Vegetarian' : 'Non-vegetarian'}</div>
          <h3>{dish.n}</h3>
        </div>
        <button className="x" onClick={onClose} aria-label="Close">&times;</button>
      </div>
      <div className="m-body" dangerouslySetInnerHTML={{ __html: body }} />
      <div className="m-foot">
        <span className="price">₹{dish.p}</span>
        {/* <button className="btn line sm" onClick={onSave}>{isSaved ? 'Saved' : 'Save'}</button> */}
        <button className="btn" onClick={onSave}>{isSaved ? 'Saved' : 'Save'}</button>
        {/* <button className="btn line sm" onClick={onCompare}>Add to compare</button> */}
        {/* <button className="btn" onClick={onAdd}>Add to cart</button> */}
      </div>
    </div>
  );
}

function CompareModal({ ids, onClose, onClear, menu }: any) {
  const [a, b] = ids.map((id: string) => menu.find((m: Dish) => m.id === id));
  const row = (label: string, va: any, vb: any, better: string, unit = '') => {
    let wa = '', wb = '';
    if (better === 'hi') { wa = va > vb ? 'win' : ''; wb = vb > va ? 'win' : ''; }
    if (better === 'lo') { wa = va < vb ? 'win' : ''; wb = vb < va ? 'win' : ''; }
    return `<tr><td>${label}</td><td class="${wa}">${va}${unit}</td><td class="${wb}">${vb}${unit}</td></tr>`;
  };
  const body = `
    <p style="font-size:14.5px;color:var(--ink-2);margin-bottom:18px">Green marks the better number on that row — more protein, fewer calories, less oil. Which of those matters is up to you.</p>
    <div class="tblwrap"><table class="tbl data flat">
      <thead><tr><th></th><th>${esc(a.n)}</th><th>${esc(b.n)}</th></tr></thead>
      <tbody>
        ${row('Category', a.cat, b.cat, '')}
        ${row('Price', '₹' + a.p, '₹' + b.p, '')}
        ${row('Protein', a.pro, b.pro, 'hi', ' g')}
        ${row('Energy', a.kcal, b.kcal, 'lo', ' kcal')}
        ${row('Carbohydrate', a.carb, b.carb, '', ' g')}
        ${row('Fat', a.fat, b.fat, 'lo', ' g')}
        ${row('Added oil', a.oil, b.oil, 'lo', ' ml')}
        ${row('Portion weight', a.wt, b.wt, 'hi', ' g')}
        ${row('Protein density', density(a).toFixed(1), density(b).toFixed(1), 'hi', ' g/100 kcal')}
        ${row('Protein per ₹100', (a.pro / a.p * 100).toFixed(1), (b.pro / b.p * 100).toFixed(1), 'hi', ' g')}
        ${row('Vegetarian', a.veg ? 'Yes' : 'No', b.veg ? 'Yes' : 'No', '')}
        <tr><td>Allergens</td><td>${allergensFor(a).join(', ') || 'None flagged'}</td><td>${allergensFor(b).join(', ') || 'None flagged'}</td></tr>
      </tbody></table></div>`;
  return (
    <div className="modal wide on" role="dialog" aria-modal="true">
      <div className="m-head">
        <div>
          <div className="kick">Side by side</div>
          <h3>Compare dishes</h3>
        </div>
        <button className="x" onClick={onClose} aria-label="Close">&times;</button>
      </div>
      <div className="m-body" dangerouslySetInnerHTML={{ __html: body }} />
      <div className="m-foot">
        <button className="btn line sm" onClick={onClear}>Clear comparison</button>
        <button className="btn sm" onClick={onClose} style={{ marginLeft: 'auto' }}>Close</button>
      </div>
    </div>
  );
}

function FbModal({ onClose }: any) {
  const { fb } = useStore();
  const stars = (n: number) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const line = (k: string, v: string) => `<div class="tl"><span>${k}</span><span>${v}</span></div>`;
  const rated = Object.keys(fb.rates);
  const body = `
    <div class="ticket-out">
      <div style="text-align:center;margin-bottom:14px">
        <b style="font-family:var(--disp);font-size:20px;color:var(--brand);text-transform:uppercase">Proteined</b><br>
        <span style="font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted)">Docket · ${new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
      </div>
      ${rated.map((r) => line(r, stars(fb.rates[r]))).join('')}
      ${fb.fix.size ? line('Fix first', Array.from(fb.fix).join(', ')) : ''}
    </div>
    <p className="fineprint">Demo build — this docket has not been transmitted anywhere. In the live site it prints at the pass and lands in the owner's inbox within the minute.</p>`;
  return (
    <div className="modal slim on" role="dialog" aria-modal="true">
      <div className="m-head">
        <div>
          <div className="kick">Docket received</div>
          <h3>Thanks — this is what we heard</h3>
        </div>
        <button className="x" onClick={onClose} aria-label="Close">&times;</button>
      </div>
      <div className="m-body" dangerouslySetInnerHTML={{ __html: body }} />
      <div className="m-foot">
        <button className="btn sm" onClick={onClose} style={{ marginLeft: 'auto' }}>Close</button>
      </div>
    </div>
  );
}
