'use client';

import { useStore, ING, refDay } from '@/lib/store';
import { ST, SLOTS, SIDE_STICKERS, BASE_IDS, BOWL_DARK } from '@/lib/plate';
import { LAYER_OF, GROUP_TINT } from '@/lib/content';
import { esc, clamp, pct, rupee } from '@/lib/utils-content';
import { useEffect, useState, useMemo } from 'react';

export default function BuildPanel() {
  const { panel, build, toggleIngredient, clearBuild, lastAdded, addToCart, saveMeal, targets, toast } = useStore();
  if (panel !== 'build') return null;

  const allIng = ING.flatMap((g) => g.items);
  const picked = allIng.filter((i) => build[i.id]);

  const totals = useMemo(() => {
    return picked.reduce((a, i) => ({
      c: a.c + i.c, w: a.w + i.w, k: a.k + i.k, p: a.p + i.p, f: a.f + i.f, o: a.o + i.o, fb: a.fb + (i.fb || 0),
    }), { c: 0, w: 0, k: 0, p: 0, f: 0, o: 0, fb: 0 });
  }, [picked]);

  const carb = Math.max(0, Math.round((totals.k - totals.p * 4 - totals.f * 9) / 4));
  const ref = refDay(targets);
  const ready = picked.length >= 2;

  const buildLabel = () => {
    const base = allIng.find((i) => build[i.id] && i.id.startsWith('ba'));
    const pro = allIng.find((i) => build[i.id] && i.id.startsWith('pr'));
    if (base && pro) return pro.n.replace(/,.*$/, '') + ' on ' + base.n.toLowerCase();
    if (base) return 'Custom ' + base.n.toLowerCase() + ' bowl';
    return 'Custom meal (' + picked.length + ' items)';
  };

  return (
    <section className="panel on" id="p-build">
      <div className="eyebrow">Custom meal builder</div>
      <h2 className="sec-h">Build a Meal</h2>
      <p className="sub">
        Start with a base, add what you want. Your bowl gets plated on screen as you go, and cost, calories, protein, fibre and added oil update with every tap.
      </p>

      <div className="minitally on" id="minitally">
        <div className="row">
          <div className="m"><span>Kcal</span><b>{Math.round(totals.k)}</b></div>
          <div className="m"><span>Protein</span><b>{totals.p.toFixed(0)} g</b></div>
          <div className="m"><span>Cost</span><b>{rupee(totals.c)}</b></div>
          <button className="btn warm sm" onClick={() => document.getElementById('tally')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>See total</button>
        </div>
      </div>

      <div className="build" style={{ marginTop: '24px' }}>
        <div className="box">
          <div className="box-h"><h3>Pick your ingredients</h3><span className="label">Base first</span></div>
          <div className="box-b" id="b-groups">
            {ING.map((g) => (
              <div className="igroup" key={g.g}>
                <div className="igroup-h">
                  <i style={{ background: GROUP_TINT[g.g] || 'var(--brand)' }} />
                  <h3 style={{ fontSize: '19px' }}>{g.g}</h3>
                </div>
                <p className="cap">{g.cap}</p>
                <div className="igrid">
                  {g.items.map((i) => {
                    const on = !!build[i.id];
                    return (
                      <button
                        key={i.id}
                        className={`ing${on ? ' on' : ''}`}
                        aria-pressed={on}
                        onClick={() => toggleIngredient(i.id, !!g.one)}
                      >
                        <span className="tick">✓</span>
                        <span style={{ flex: 1 }}>
                          <span className="nm">{i.n}</span>
                          <span className="mt">{i.q} · {i.k} kcal · {i.p}P{i.fb ? ` · ${i.fb}F` : ''}{i.o ? ` · ${i.o}ml oil` : ''}</span>
                        </span>
                        <span className="pr">₹{i.c}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tally" id="tally">
          <div className="box tally-scroll">
            <div className="box-h"><h3>Running total</h3><span className="label">{picked.length ? `${picked.length} item${picked.length === 1 ? '' : 's'}` : '0 items'}</span></div>
            <div className="box-b">
              <div className="picked">{picked.length ? picked.map((i) => i.n).join(' · ') : 'Nothing added yet.'}</div>

              <div className="plate" id="b-plate" dangerouslySetInnerHTML={{ __html: plateSVG(picked, lastAdded) + `<div class="plate-cap">${picked.length ? 'Your bowl, as it stands' : 'Pick a base to start plating'}</div>` }} />

              <div className="blocktitle">Your day, covered</div>
              <div className="dials" id="b-dials">
                {[
                  { v: Math.round(totals.k), t: ref.kcal, c: 'var(--brand)', cap: 'Energy', u: ' kcal' },
                  { v: +totals.p.toFixed(0), t: ref.pro, c: 'var(--pro)', cap: 'Protein', u: ' g' },
                  { v: +totals.fb.toFixed(0), t: ref.fibre, c: 'var(--fib)', cap: 'Fibre', u: ' g' },
                ].map((d) => <Dial key={d.cap} value={d.v} target={d.t} colour={d.c} cap={d.cap} unit={d.u} />)}
              </div>
              <p style={{ fontSize: '12px', color: 'var(--muted)', margin: '-4px 0 14px' }}>
                {targets ? 'Share of your own daily targets.' : 'Share of a 2,000 kcal reference day — set your targets to make these yours.'}
              </p>

              <div className="blocktitle">Where the calories come from</div>
              <Pie totals={totals} />

              <div className="blocktitle">Per portion</div>
              <div className="tline"><span className="nm">Weight</span><b className="num">{Math.round(totals.w)} g</b></div>
              <div className="tline"><span className="nm">Energy</span><b className="num">{Math.round(totals.k)} kcal</b></div>
              <div className="tline"><span className="nm"><i className="sw" style={{ background: 'var(--pro)' }} />Protein</span><b className="num">{totals.p.toFixed(1)} g</b></div>
              <div className="tline"><span className="nm"><i className="sw" style={{ background: 'var(--carb)' }} />Carbs</span><b className="num">{carb} g</b></div>
              <div className="tline"><span className="nm"><i className="sw" style={{ background: 'var(--fat)' }} />Fat</span><b className="num">{totals.f.toFixed(1)} g</b></div>
              <div className="tline"><span className="nm"><i className="sw" style={{ background: 'var(--fib)' }} />Fibre</span><b className="num">{totals.fb.toFixed(1)} g</b></div>
              <div className="tline"><span className="nm"><i className="sw" style={{ background: 'var(--oil)' }} />Added oil</span><b className="num">{totals.o} ml</b></div>
              <div className="oilbar"><i style={{ width: `${Math.min(100, totals.o / 15 * 100)}%`, background: totals.o > 15 ? 'var(--warn)' : 'var(--oil)' }} /></div>
              <p style={{ fontSize: '12px', color: 'var(--muted)' }}>Kitchen guideline: keep added oil under 15 ml per meal.</p>
              <div className="tline" style={{ marginTop: '6px' }}><span className="nm">Protein density</span><b className="num">{totals.k ? (totals.p / totals.k * 100).toFixed(1) + ' g/100 kcal' : '—'}</b></div>
              <div className="tline tot"><span className="nm">Cost</span><b className="num">{rupee(totals.c)}</b></div>

              <button
                className="btn full"
                style={{ marginTop: '16px' }}
                disabled={!ready}
                onClick={() => {
                  addToCart({ key: 'b:' + Date.now(), name: buildLabel(), price: Math.round(totals.c), kcal: Math.round(totals.k), pro: +totals.p.toFixed(1), fibre: +totals.fb.toFixed(1), slot: 'Built by you', custom: true });
                }}
              >
                Add to cart
              </button>
              <div className="rowend" style={{ marginTop: '9px', gap: '9px' }}>
                <button className="btn line sm" style={{ flex: 1 }} disabled={!ready} onClick={() => {
                  saveMeal(buildLabel(), { ...totals, carb, n: picked.length, names: picked.map((i) => i.n) }, Object.keys(build));
                }}>Save this meal</button>
                <button className="btn line sm" style={{ flex: 1 }} onClick={clearBuild}>Clear</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dial({ value, target, colour, cap, unit }: { value: number; target: number; colour: string; cap: string; unit: string }) {
  const p = target ? Math.round((value / target) * 100) : 0;
  const d = clamp(p, 0, 100);
  return (
    <div className="dial">
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <circle className="ring" cx="21" cy="21" r="15.9155" fill="none" stroke="var(--sand-2)" strokeWidth="4.4" />
        <circle className="val" cx="21" cy="21" r="15.9155" fill="none" stroke={colour} strokeWidth="4.4" strokeLinecap="round" strokeDasharray={`${d} ${100 - d}`} />
        <text className="ctr" x="21" y="22.4">{p}%</text>
      </svg>
      <span className="cap">{cap}</span>
      <span className="amt">{value}{unit} / {target}{unit}</span>
    </div>
  );
}

function Pie({ totals }: { totals: any }) {
  const pk = totals.p * 4, ck = Math.max(0, Math.round((totals.k - totals.p * 4 - totals.f * 9) / 4)) * 4, fk = totals.f * 9;
  const tot = pk + ck + fk;
  if (!tot) {
    return (
      <div className="piewrap">
        <div className="pie" style={{ background: 'var(--sand-2)' }} />
        <div className="pie-key"><span>Add something and this splits your meal&apos;s calories between protein, carbohydrate and fat.</span></div>
      </div>
    );
  }
  const a = (pk / tot) * 100, b = a + (ck / tot) * 100;
  return (
    <div className="piewrap">
      <div
        className="pie"
        role="img"
        aria-label={`Protein ${Math.round(pk / tot * 100)} percent, carbohydrate ${Math.round(ck / tot * 100)} percent, fat ${Math.round(fk / tot * 100)} percent of this meal's calories`}
        style={{ background: `conic-gradient(var(--pro) 0 ${a.toFixed(1)}%,var(--carb) ${a.toFixed(1)}% ${b.toFixed(1)}%,var(--fat) ${b.toFixed(1)}% 100%)` }}
      />
      <div className="pie-key">
        <span><i style={{ background: 'var(--pro)' }} />Protein {Math.round(pk / tot * 100)}%</span>
        <span><i style={{ background: 'var(--carb)' }} />Carbohydrate {Math.round(ck / tot * 100)}%</span>
        <span><i style={{ background: 'var(--fat)' }} />Fat {Math.round(fk / tot * 100)}%</span>
      </div>
    </div>
  );
}

function plateSVG(picked: any[], lastAdded: string | null): string {
  const base = picked.find((i) => i.id.startsWith('ba'));
  const bits: Record<string, any[]> = { protein: [], veg: [], sauce: [], top: [], side: [] };
  picked.forEach((i) => {
    const layer = LAYER_OF[i.id.slice(0, 2)];
    if (!layer || layer === 'base') return;
    if (layer === 'top' && SIDE_STICKERS.includes(i.s)) bits.side.push(i);
    else bits[layer].push(i);
  });

  let g = '';
  if (base) {
    g += (ST[base.s] || ST.riceWhite)();
  } else {
    g += `<ellipse cx="140" cy="164" rx="74" ry="9" fill="#1B2036" opacity=".10"/>
      <path d="M74 104h132c0 32-27 57-66 57s-66-25-66-57z" fill="${BOWL_DARK}" opacity=".28"/>
      <ellipse cx="140" cy="104" rx="66" ry="7.6" fill="${BOWL_DARK}" opacity=".3"/>
      <text x="140" y="128" text-anchor="middle" font-family="DM Sans,sans-serif" font-size="11" fill="#fff" opacity=".85">pick a base</text>`;
  }

  const place = (item: any, layer: string, idx: number) => {
    const slots = SLOTS[layer];
    const [x, y] = slots[idx % slots.length];
    const nudge = idx >= slots.length ? (idx % 2 ? 7 : -7) : 0;
    const art = item.s === 'drizzle' ? ST.drizzle(item.col || '#fff') : (ST[item.s] ? ST[item.s]() : '');
    if (!art) return '';
    const cls = lastAdded === item.id ? ' class="pop"' : '';
    return `<g${cls} transform="translate(${x + nudge},${y})">${art}</g>`;
  };

  ['protein', 'veg', 'sauce', 'top', 'side'].forEach((layer) => {
    bits[layer].forEach((item, idx) => { g += place(item, layer, idx); });
  });

  const names = picked.map((i) => i.n).join(', ');
  return `<svg viewBox="0 0 280 190" role="img" aria-label="${names ? esc('Your bowl so far: ' + names) : 'An empty bowl'}">${g}</svg>`;
}
