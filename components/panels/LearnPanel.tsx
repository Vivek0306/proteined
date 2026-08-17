'use client';

import { useStore, MENU } from '@/lib/store';
import { GAP, FAQ, KEY_ROWS, CAT_TINT } from '@/lib/content';
import { density, esc } from '@/lib/utils-content';
import { useState, useEffect, useRef } from 'react';

export default function LearnPanel() {
  const { panel, setOpenGlossKey, densCat, setDensCat } = useStore();
  if (panel !== 'learn') return null;

  return (
    <section className="panel on" id="p-learn">
      <div className="eyebrow">The nutrition behind the menu</div>
      <h2 className="sec-h">Why we count what we count</h2>
      <p className="sub">
        Four numbers help decide whether a meal works for you: how much energy it carries, how much protein comes with it, how many carbs it contains, and how much fat rounds it out.
      </p>

      <div className="stack" style={{ paddingTop: '32px' }}>
        <div className="statgrid">
          <div>
            <b className="num">0.83</b>
            <span>
              g/kg — ICMR-NIN 2020 reference protein intake for a healthy adult
            </span>
          </div>

          <div>
            <b className="num">1.2–2.0</b>
            <span>
              g/kg — a commonly used protein range for people training regularly
            </span>
          </div>

          <div>
            <b className="num">30 g+</b>
            <span>
              protein — a useful benchmark for a protein-forward main meal
            </span>
          </div>

          <div>
            <b className="num">4</b>
            <span>
              numbers — calories, protein, carbs, and fat give you the clearest picture of a meal
            </span>
          </div>
        </div>

        {/* Commented for future-use */}
        {/* <section>
          <div className="eyebrow">The gap, drawn</div>
          <h3 style={{ fontSize: '26px', marginBottom: '10px' }}>Energy usually lands. Protein usually doesn&apos;t.</h3>
          <div className="rdakey"><i /> The vertical mark is the ICMR-NIN safe intake for a 70 kg adult</div>
          <div className="box"><div className="box-b" id="gapbars"><GapBars /></div></div>
        </section> */}

        <section>
          <div className="eyebrow">Protein density</div>
          <h3 style={{ fontSize: '26px', marginBottom: '10px' }}>Grams of protein per 100 kcal</h3>
          <p className="sub" style={{ marginBottom: '22px' }}>
            The single most useful number on this site, and one almost nobody publishes. It tells you how much protein you are buying for the calories you are spending. Above 8 g/100 kcal is lean. Below 4 is mostly carbohydrate or fat wearing a protein label.
          </p>
          <DensityTable densCat={densCat} setDensCat={setDensCat} />
          <ColourKey setOpenGlossKey={setOpenGlossKey} />
        </section>

        <section>
          <div className="eyebrow">Common questions</div>
          <h3 style={{ fontSize: '26px', marginBottom: '20px' }}>Straight answers</h3>
          <FaqList />
        </section>
      </div>
    </section>
  );
}

function GapBars() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimate(true), 120); return () => clearTimeout(t); }, []);
  return (
    <>
      {GAP.map((g, i) => (
        <div className="gapbar" key={i}>
          <div className="gapbar-h">
            <h4 style={{ fontSize: '15.5px', fontFamily: 'var(--body)', fontWeight: 600 }}>{g.title}</h4>
            <span className="num">{g.value}</span>
          </div>
          <div className="gaptrack">
            <i style={{ width: animate ? `${g.pct}%` : '0%', background: g.colour }} />
            {g.rda && <span className="rdaline" style={{ left: `${g.rda}%` }} />}
          </div>
          <p className="gapnote">{g.note}</p>
        </div>
      ))}
    </>
  );
}

function DensityTable({ densCat, setDensCat }: { densCat: string; setDensCat: (v: string) => void }) {
  const cats = ['All', ...Array.from(new Set(MENU.map((m) => m.cat)))];
  const rows = MENU.filter((m) => densCat === 'All' || m.cat === densCat).sort((a, b) => density(b) - density(a));
  const avg = rows.reduce((a, m) => a + density(m), 0) / rows.length;
  const [open, setOpen] = useState(false);

  return (
    <div className={`disc${open ? ' open' : ''}`} id="disc-dens">
      <button className="disc-h" aria-expanded={open} onClick={() => setOpen(!open)}>
        <h4>Every dish ranked, densest first</h4>
        <span className="label">{rows.length} dishes</span>
        <span className="cv" />
      </button>
      {open && (
        <div className="disc-b"><div className="inner">
          <div className="tb-row" style={{ marginBottom: '16px' }}>
            <select value={densCat} onChange={(e) => setDensCat(e.target.value)} aria-label="Filter the table by category">
              {cats.map((c) => <option key={c} value={c}>{c === 'All' ? 'All categories' : c}</option>)}
            </select>
            <span className="label">Average {avg.toFixed(1)} g / 100 kcal</span>
          </div>
          <div className="tblwrap">
            <table className="tbl data" id="dens-table">
              <thead><tr><th>Dish</th><th>Protein</th><th>Energy</th><th>g / 100 kcal</th></tr></thead>
              <tbody>
                {rows.map((m) => {
                  const d = density(m);
                  return (
                    <tr key={m.id}>
                      <td><span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '3px', background: CAT_TINT[m.cat], marginRight: '9px' }} />{m.n}</td>
                      <td className="num">{m.pro} g</td>
                      <td className="num">{m.kcal}</td>
                      <td className="num"><b style={{ color: d >= 8 ? 'var(--good)' : d >= 6 ? 'var(--ink)' : 'var(--muted)' }}>{d.toFixed(1)}</b></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="fineprint">Ranked live from the menu data. Oat bowls and French toast sit lower by design — they are breakfasts built around slow carbohydrate, not lean protein.</p>
        </div></div>
      )}
    </div>
  );
}

function ColourKey({ setOpenGlossKey }: { setOpenGlossKey: (k: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`disc${open ? ' open' : ''}`} id="disc-key">
      <button className="disc-h" aria-expanded={open} onClick={() => setOpen(!open)}>
        <h4>How to read the colours on this site</h4>
        <span className="label">Legend</span>
        <span className="cv" />
      </button>
      {open && (
        <div className="disc-b"><div className="inner">
          <p className="sub" style={{ marginBottom: '18px' }}>
            Protein, carbohydrate, fat and fibre each keep the same colour on every card, chart and label. Bright colour here always means &ldquo;this is a number that matters&rdquo; — never decoration.
          </p>
          <div className="subgrid">
            {KEY_ROWS.map((r) => (
              <div className="subbox" key={r[0]}>
                <span className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <i style={{ width: '11px', height: '11px', borderRadius: '3px', background: r[1], flex: 'none' }} />{r[0]}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--ink-2)', display: 'block', marginTop: '4px' }}>
                  {r[2]} <button className="ib" onClick={() => setOpenGlossKey(r[3])} aria-label={`More about ${r[0]}`}>i</button>
                </span>
              </div>
            ))}
          </div>
        </div></div>
      )}
    </div>
  );
}

function FaqList() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  return (
    <div className="faq" id="faq">
      {FAQ.map((f, i) => (
        <div className={`q${openIdx === i ? ' open' : ''}`} key={i}>
          <button
            aria-expanded={openIdx === i}
            onClick={() => setOpenIdx(openIdx === i ? null : i)}
          >
            {f.q}
          </button>
          <div className="a" style={{ maxHeight: openIdx === i ? 560 : 0 }}>
            <p>{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
