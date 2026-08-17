'use client';

import { useStore } from '@/lib/store';
import { CONDITIONS, ALLERGENS, CONDITION_MAP } from '@/lib/conditions';
import { ACT_LABEL, GOAL_LABEL, REF } from '@/lib/content';
import { condName, allgName, esc, bmiBand, pct } from '@/lib/utils-content';
import { useState, useRef, useEffect } from 'react';

export default function CalcPanel() {
  const { panel, profile, setProfile, calculate, targets, setOpenGlossKey, toast } = useStore();
  const [sexBad, setSexBad] = useState(false);
  const [ageBad, setAgeBad] = useState(false);
  const [wtBad, setWtBad] = useState(false);
  const [htBad, setHtBad] = useState(false);

  if (panel !== 'calc') return null;

  const handleCalc = () => {
    const age = +(document.getElementById('c-age') as HTMLInputElement).value;
    const wt = +(document.getElementById('c-wt') as HTMLInputElement).value;
    const ht = +(document.getElementById('c-ht') as HTMLInputElement).value;
    const actEl = document.querySelector('#p-calc input[name=act]:checked') as HTMLInputElement | null;
    const miss: string[] = [];
    if (!age || age < 14 || age > 90) { setAgeBad(true); miss.push('age'); }
    if (!wt || wt < 30 || wt > 200) { setWtBad(true); miss.push('weight'); }
    if (!ht || ht < 120 || ht > 220) { setHtBad(true); miss.push('height'); }
    if (!profile.sex) { setSexBad(true); miss.push('sex'); }
    if (!actEl) miss.push('activity level');
    if (miss.length) {
      toast('Still need your ' + miss.slice(0, 2).join(' and ') + (miss.length > 2 ? ' and more' : ''));
      return;
    }
    calculate(age, wt, ht, profile.sex!, actEl!.value as 'sed' | 'mod' | 'hvy', profile.goal);
  };

  return (
    <section className="panel on" id="p-calc">
      <div className="eyebrow">Daily requirement calculator</div>
      <h2 className="sec-h">Daily Targets</h2>
      <p className="sub">
        Energy comes from what your body spends at rest plus how much you move, then gets checked against the ICMR-NIN Recommended Dietary Allowances for Indians (2020). Protein is set per kilogram of body weight. Takes about thirty seconds.
      </p>

      <div className="chips" style={{ marginTop: '20px' }}>
        <button className="chip" onClick={() => setOpenGlossKey('rda')}>What is an RDA?</button>
        <button className="chip" onClick={() => setOpenGlossKey('bmr')}>Where the energy number comes from</button>
        <button className="chip" onClick={() => setOpenGlossKey('protein')}>How much protein?</button>
        <button className="chip" onClick={() => setOpenGlossKey('deficit')}>Deficits and surpluses</button>
      </div>

      <div className="two" style={{ marginTop: '28px' }}>
        <div className="box">
          <div className="box-h"><h3>About you</h3><span className="label">Step 1</span></div>
          <div className="box-b">
            <div className="pair">
              <div className="fg">
                <label className="label" htmlFor="c-age">Age (years)</label>
                <input type="number" id="c-age" placeholder="e.g. 28" min={14} max={90} inputMode="numeric"
                  className={ageBad ? 'bad' : ''} onChange={() => setAgeBad(false)} />
              </div>
              <div className="fg">
                <span className="label">Sex</span>
                <div className={`seg${sexBad ? ' bad' : ''}`} id="c-sex">
                  <button data-v="m" aria-pressed={profile.sex === 'm'} onClick={() => { setProfile({ sex: 'm' }); setSexBad(false); }}>Male</button>
                  <button data-v="f" aria-pressed={profile.sex === 'f'} onClick={() => { setProfile({ sex: 'f' }); setSexBad(false); }}>Female</button>
                </div>
              </div>
            </div>
            <div className="pair">
              <div className="fg">
                <label className="label" htmlFor="c-wt">Weight (kg)</label>
                <input type="number" id="c-wt" placeholder="e.g. 70" min={30} max={200} inputMode="decimal"
                  className={wtBad ? 'bad' : ''} onChange={() => setWtBad(false)} />
              </div>
              <div className="fg">
                <label className="label" htmlFor="c-ht">Height (cm)</label>
                <input type="number" id="c-ht" placeholder="e.g. 172" min={120} max={220} inputMode="numeric"
                  className={htBad ? 'bad' : ''} onChange={() => setHtBad(false)} />
              </div>
            </div>

            <div className="fg">
              <span className="label">Activity level <button className="ib" onClick={() => setOpenGlossKey('bmr')} aria-label="About activity levels">i</button></span>
              <label className="opt"><input type="radio" name="act" value="sed" onChange={() => setProfile({ act: 'sed' })} /><b>Sedentary</b><span>Desk job, little or no planned exercise. Most of the day seated.</span></label>
              <label className="opt"><input type="radio" name="act" value="mod" onChange={() => setProfile({ act: 'mod' })} /><b>Moderate</b><span>Walking or light training most days, or a job on your feet.</span></label>
              <label className="opt"><input type="radio" name="act" value="hvy" onChange={() => setProfile({ act: 'hvy' })} /><b>Heavy / active</b><span>Hard training 5+ days a week, or physically demanding work.</span></label>
            </div>

            <div className="fg">
              <span className="label">Goal</span>
              <div className="seg" id="c-goal">
                <button data-v="lose" aria-pressed={profile.goal === 'lose'} onClick={() => setProfile({ goal: 'lose' })}>Lose fat</button>
                <button data-v="maintain" aria-pressed={profile.goal === 'maintain'} onClick={() => setProfile({ goal: 'maintain' })}>Maintain</button>
                <button data-v="gain" aria-pressed={profile.goal === 'gain'} onClick={() => setProfile({ goal: 'gain' })}>Build muscle</button>
              </div>
            </div>

            {/* <div className="fg">
              <span className="label">Health conditions (optional)</span>
              <MultiSelect
                groups={CONDITIONS}
                get={() => profile.conds}
                set={(v: string[]) => setProfile({ conds: v })}
                name={(v: string) => condName(v, CONDITION_MAP)}
                other
                otherLabel="Something else"
                otherPlaceholder="Type a condition and press enter"
                placeholder="Tap to choose from the list"
                chipClass="flat"
              />
              <p className="hint">We only use these to shift the numbers we show you — carbohydrate share, protein ceiling, sodium notes. Nothing here is stored or sent anywhere.</p>
            </div> */}

            <div className="fg" style={{ marginBottom: 0 }}>
              <span className="label">Allergies &amp; things to avoid (optional)</span>
              <MultiSelect
                groups={ALLERGENS}
                get={() => profile.allg}
                set={(v: string[]) => setProfile({ allg: v })}
                name={allgName}
                other
                otherLabel="Not on the list?"
                otherPlaceholder="Type your allergy and press enter"
                placeholder="Tap to choose from the list"
                chipClass="alert"
              />
              <p className="hint">Anything you pick gets flagged on the menu, and you can hide those dishes in one tap. Not on the list? There is a box at the bottom of the dropdown to type your own.</p>
            </div>
          </div>
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--line)', background: 'var(--paper)' }}>
            <button className="btn full" onClick={handleCalc}>Calculate my targets</button>
            <p className="fineprint">For finer calculations you can refer to the calorie calculator from the following <a href="https://www.calculator.net/calorie-calculator.html" className='underline' target="_blank" rel="noopener noreferrer">link</a>.</p>
            <p className="fineprint">This is a general estimate for meal planning, not a clinical prescription. If you are managing a diagnosed condition or taking medication, treat your doctor&apos;s or dietitian&apos;s advice as the one that counts.</p>
          </div>
        </div>

        <ResultPanel targets={targets} />
      </div>
    </section>
  );
}

function ResultPanel({ targets }: { targets: any }) {
  const { go } = useStore();
  if (!targets) {
    return (
      <div className="box dark" id="c-out" aria-live="polite">
        <div className="box-h"><h3>Your daily targets</h3><span className="label" style={{ color: 'rgba(255,255,255,.6)' }}>Step 2</span></div>
        <div className="box-b">
          <div className="empty" style={{ color: 'rgba(255,255,255,.66)' }}>
            Fill in the form and press calculate.<br />
            Your targets appear here, load into the gauge at the bottom of the screen, and save to Your Space.
          </div>
        </div>
      </div>
    );
  }

  const t = targets;
  const ref = REF[t.sex][t.act];
  const pk = t.pro * 4, ck = t.carb * 4, fk = t.fat * 9, tot = pk + ck + fk;
  const notes: [string, string][] = [['Energy', t.goal === 'lose' ? `A deficit of about 500 kcal a day tracks to roughly 0.4 kg of fat loss a week. We floor it at ${t.sex === 'm' ? '1,500' : '1,200'} kcal so protein and micronutrients still fit.` : t.goal === 'gain' ? 'A surplus of about 300 kcal a day supports muscle gain without much fat riding along, provided training is consistent.' : 'Energy set at your estimated maintenance level.']];

  return (
    <div className="box dark" id="c-out" aria-live="polite">
      <div className="box-h"><h3>Your daily targets</h3><span className="label" style={{ color: 'rgba(255,255,255,.6)' }}>Result</span></div>
      <div className="box-b">
        <div className="res-big">
          <div><b className="num">{t.kcal.toLocaleString('en-IN')}</b><span className="label" style={{ color: 'rgba(255,255,255,.72)' }}>kcal per day</span></div>
          <div><b className="num">{t.pro} g</b><span className="label" style={{ color: 'rgba(255,255,255,.72)' }}>protein per day</span></div>
        </div>
        <div className="split">
          <div style={{ background: 'var(--pro)', width: `${(pk / tot * 100).toFixed(1)}%` }}>{Math.round(pk / tot * 100)}%</div>
          <div style={{ background: 'var(--carb)', width: `${(ck / tot * 100).toFixed(1)}%` }}>{Math.round(ck / tot * 100)}%</div>
          <div style={{ background: 'var(--fat)', width: `${(fk / tot * 100).toFixed(1)}%` }}>{Math.round(fk / tot * 100)}%</div>
        </div>
        <div className="split-key">
          <span>Protein {t.pro} g</span><span>Carbs {t.carb} g</span><span>Fat {t.fat} g</span>
        </div>
        <table className="res-table">
          <tbody>
            <tr><td>Energy at complete rest</td><td>{t.rest.toLocaleString('en-IN')} kcal</td></tr>
            <tr><td>Activity level</td><td>{ACT_LABEL[t.act]}</td></tr>
            <tr><td>Goal</td><td>{GOAL_LABEL[t.goal]}</td></tr>
            <tr><td>Maintenance energy</td><td>{t.maintain.toLocaleString('en-IN')} kcal</td></tr>
            <tr><td>ICMR-NIN reference, same activity</td><td>{ref.toLocaleString('en-IN')} kcal</td></tr>
            <tr><td>Protein target</td><td>{t.gkg} g per kg</td></tr>
            <tr><td>ICMR-NIN protein RDA (0.83 g/kg)</td><td>{t.rdaProtein} g</td></tr>
            <tr><td>Fibre target</td><td>{t.fibre} g</td></tr>
            <tr><td>BMI</td><td>{t.bmi.toFixed(1)} — {bmiBand(t.bmi)}</td></tr>
          </tbody>
        </table>
        {notes.map((n, i) => (
          <div className="note" key={i}><b>{n[0]}</b>{n[1]}</div>
        ))}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '16px' }}>
          <button className="btn warm px-5" onClick={() => go('menu')}>Find meals that fit</button>
          {/* <button className="btn ghost sm" onClick={() => go('you')}>See it in Your Space</button> */}
        </div>
        <p className="fineprint" style={{ color: 'rgba(255,255,255,.58)' }}>Estimates for meal planning. Not a substitute for individual medical or dietetic advice.</p>
      </div>
    </div>
  );
}

function MultiSelect({ groups, get, set, name, other, otherLabel, otherPlaceholder, placeholder, chipClass }: any) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  const list = get();

  const toggle = (id: string, solo?: boolean) => {
    const cur = get();
    const next = [...cur];
    if (solo) {
      const clean = next.filter((v: string) => v.startsWith('other:'));
      if (next.includes(id)) { set(clean); }
      else { set([...clean, id]); }
    } else {
      const soloIds = groups.flatMap((g: any) => g.items).filter((i: any) => i.solo).map((i: any) => i.id);
      const clean = next.filter((v: string) => !soloIds.includes(v));
      if (clean.includes(id)) { set(clean.filter((v: string) => v !== id)); }
      else { set([...clean, id]); }
    }
  };

  const removeItem = (v: string) => {
    set(get().filter((x: string) => x !== v));
  };

  const addOther = (val: string) => {
    const cur = get();
    val.split(',').map((x) => x.trim()).filter(Boolean).forEach((x) => {
      const tag = 'other:' + x;
      if (!cur.some((y: string) => y.toLowerCase() === tag.toLowerCase())) cur.push(tag);
    });
    set([...cur]);
  };

  const lab = list.length <= 2 ? list.map(name).join(', ') : name(list[0]) + ' + ' + (list.length - 1) + ' more';

  return (
    <div className={`dd${open ? ' open' : ''}`} ref={ref}>
      <button
        className="dd-btn"
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
      >
        <span className={`dd-lab${list.length ? '' : ' ph'}`}>{list.length ? lab : placeholder}</span>
        {list.length > 0 && <span className="cnt">{list.length}</span>}
        <span className="cv" />
      </button>
      <div className="dd-panel" role="listbox" aria-multiselectable="true">
        {groups.map((g: any) => (
          <div key={g.g}>
            <div className="dd-grp">{g.g}</div>
            {g.items.map((i: any) => (
              <label className="dd-item" key={i.id} onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={list.includes(i.id)}
                  onChange={() => toggle(i.id, i.solo)}
                />
                <span>{i.label}{i.sub ? <small>{i.sub}</small> : null}</span>
              </label>
            ))}
          </div>
        ))}
        {other && (
          <>
            <div className="dd-grp">{otherLabel}</div>
            <div className="dd-other">
              <input
                type="text"
                placeholder={otherPlaceholder}
                aria-label={otherLabel}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addOther((e.target as HTMLInputElement).value); (e.target as HTMLInputElement).value = ''; } }}
              />
            </div>
          </>
        )}
        <div className="dd-foot">
          <button className="btn line xs" onClick={(e) => { e.stopPropagation(); set([]); }}>Clear all</button>
          <button className="btn xs" onClick={(e) => { e.stopPropagation(); setOpen(false); }} style={{ marginLeft: 'auto' }}>Done</button>
        </div>
      </div>
      <div className="picked-row" style={{ marginTop: '11px' }}>
        {list.map((v: string) => (
          <span key={v} className={`tag ${chipClass}`}>
            {name(v)}
            <button onClick={() => removeItem(v)} aria-label={`Remove ${name(v)}`}>&times;</button>
          </span>
        ))}
      </div>
    </div>
  );
}
