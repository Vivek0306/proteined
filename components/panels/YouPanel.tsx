'use client';

import { useStore, MENU } from '@/lib/store';
import { DAYS, MEALSLOTS, ACT_LABEL, GOAL_LABEL, REF_DAY } from '@/lib/content';
import { CONDITION_MAP } from '@/lib/conditions';
import { condName, allgName, esc, rupee, pct, clamp, fibreOf, slotFor } from '@/lib/utils-content';
import { artFor } from '@/lib/art';
import { useState } from 'react';
import type { Dish, SavedMeal, PlanEntry } from '@/lib/types';

export default function YouPanel() {
  const { panel } = useStore();
  if (panel !== 'you') return null;
  return (
    <section className="panel on" id="p-you">
      <div className="eyebrow">Everything you have told us, in one place</div>
      <h2 className="sec-h">Your Space</h2>
      <p className="sub">
        Your details, your targets, the dishes and meals you have saved, and a week you can plan out in advance. Nothing here leaves this browser — close the tab and it is gone.
      </p>
      <div className="stack" style={{ paddingTop: '28px', gap: '44px' }}>
        <ProfileSection />
        <SavedSection />
        <PlannerSection />
      </div>
    </section>
  );
}

function ProfileSection() {
  const { profile, go, targets, smart, toggleSmart } = useStore();
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const any = profile.age || profile.wt || profile.ht || profile.sex || profile.act || profile.conds.length || profile.allg.length;

  return (
    <section>
      <div className={`disc${open1 ? ' open' : ''}`}>
        <button className="disc-h" aria-expanded={open1} onClick={() => setOpen1(!open1)}>
          <h3>About you</h3>
          <span className="label">{any ? 'Saved' : 'Not filled in yet'}</span>
          <span className="cv" />
        </button>
        {open1 && (
          <div className="disc-b"><div className="inner">
            {!any ? (
              <div className="empty">Nothing here yet.<br /><button className="btn sm" onClick={() => go('calc')} style={{ marginTop: '14px' }}>Fill in your details</button></div>
            ) : (
              <>
                <div className="tblwrap" style={{ boxShadow: 'none' }}>
                  <table className="tbl flat" style={{ minWidth: 0 }}>
                    <tbody>
                      <tr><td>Age</td><td>{profile.age ? `${profile.age} years` : 'Not set'}</td></tr>
                      <tr><td>Sex</td><td>{profile.sex ? (profile.sex === 'm' ? 'Male' : 'Female') : 'Not set'}</td></tr>
                      <tr><td>Weight</td><td>{profile.wt ? `${profile.wt} kg` : 'Not set'}</td></tr>
                      <tr><td>Height</td><td>{profile.ht ? `${profile.ht} cm` : 'Not set'}</td></tr>
                      <tr><td>Activity level</td><td>{profile.act ? ACT_LABEL[profile.act] : 'Not set'}</td></tr>
                      <tr><td>Goal</td><td>{GOAL_LABEL[profile.goal] || 'Not set'}</td></tr>
                      <tr><td>Health conditions</td><td>{profile.conds.length ? profile.conds.map((c) => condName(c, CONDITION_MAP)).join(', ') : 'None given'}</td></tr>
                      <tr><td>Allergies &amp; avoids</td><td>{profile.allg.length ? profile.allg.map(allgName).join(', ') : 'None given'}</td></tr>
                    </tbody>
                  </table>
                </div>
                <div className="rowend" style={{ marginTop: '16px' }}>
                  <button className="btn line sm" onClick={() => go('calc')}>Change any of this</button>
                </div>
              </>
            )}
          </div></div>
        )}
      </div>

      <div className={`disc${open2 ? ' open' : ''}`}>
        <button className="disc-h" aria-expanded={open2} onClick={() => setOpen2(!open2)}>
          <h3>Your daily targets</h3>
          <span className="label">{targets ? `${targets.kcal.toLocaleString('en-IN')} kcal · ${targets.pro} g protein` : 'Not calculated yet'}</span>
          <span className="cv" />
        </button>
        {open2 && (
          <div className="disc-b"><div className="inner">
            {!targets ? (
              <div className="empty">No targets yet.<br /><button className="btn sm" onClick={() => go('calc')} style={{ marginTop: '14px' }}>Work them out</button></div>
            ) : (
              <>
                <div className="subgrid" style={{ marginBottom: '18px' }}>
                  <div className="subbox tint"><span className="label">Energy</span><span className="v">{targets.kcal.toLocaleString('en-IN')} kcal</span></div>
                  <div className="subbox tint"><span className="label">Protein</span><span className="v">{targets.pro} g</span></div>
                  <div className="subbox"><span className="label">Carbohydrate</span><span className="v">{targets.carb} g</span></div>
                  <div className="subbox"><span className="label">Fat</span><span className="v">{targets.fat} g</span></div>
                  <div className="subbox"><span className="label">Fibre</span><span className="v">{targets.fibre} g</span></div>
                  <div className="subbox"><span className="label">BMI</span><span className="v">{targets.bmi.toFixed(1)}</span></div>
                </div>
                <p className="fineprint" style={{ margin: 0 }}>Protein set at {targets.gkg} g per kg of body weight{targets.capped ? ', capped because of a condition you told us about' : ''}.</p>
              </>
            )}
          </div></div>
        )}
      </div>
    </section>
  );
}

function SavedSection() {
  const { saved, savedMeals, toggleSave, addToCart, loadMeal, deleteMeal, go } = useStore();
  const savedDishes = [...saved].map((id) => MENU.find((m) => m.id === id)).filter(Boolean) as Dish[];

  return (
    <section>
      <div className="eyebrow">Your shortlist</div>
      <h3 style={{ fontSize: '26px', marginBottom: '8px' }}>Saved dishes</h3>
      <p className="sub" style={{ marginBottom: '20px' }}>
        Tap the bookmark on any menu card to keep it here. From this list you can drop something straight into the cart or into a day of the week.
      </p>
      {savedDishes.length === 0 ? (
        <div className="box"><div className="empty">
          No saved dishes yet. Tap the bookmark on any menu card and it lands here.
          <br /><button className="btn sm" onClick={() => go('menu')} style={{ marginTop: '14px' }}>Open the menu</button>
        </div></div>
      ) : (
        <div className="slist">
          {savedDishes.map((m) => (
            <div className="srow" key={m.id}>
              <div className="art-mini" dangerouslySetInnerHTML={{ __html: artFor(m) }} />
              <div className="info"><b>{m.n}</b><small>{m.kcal} kcal · {m.pro} g protein · ₹{m.p}</small></div>
              <div className="acts">
                <button className="btn xs" onClick={() => addToCart({ key: 'd:' + m.id, name: m.n, price: m.p, kcal: m.kcal, pro: m.pro, fibre: fibreOf(m), slot: slotFor(m.cat) })}>Add to cart</button>
                <button className="iconbtn" aria-pressed="true" aria-label={`Remove ${m.n} from saved`} onClick={() => toggleSave(m.id)}><svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></svg></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3 style={{ fontSize: '26px', margin: '36px 0 8px' }}>Saved custom meals</h3>
      <p className="sub" style={{ marginBottom: '20px' }}>
        Combinations you built yourself, with their numbers kept exactly as they were when you saved them.
      </p>
      {savedMeals.length === 0 ? (
        <div className="box"><div className="empty">
          Nothing built yet. Make something in the builder and press <b>Save this meal</b>.
          <br /><button className="btn sm" onClick={() => go('build')} style={{ marginTop: '14px' }}>Build a meal</button>
        </div></div>
      ) : (
        <div className="slist">
          {savedMeals.map((m: SavedMeal) => (
            <div className="srow" key={m.id}>
              <div className="info">
                <b>{m.name}</b>
                <small>{m.kcal} kcal · {m.pro} g protein · {m.fibre} g fibre · ₹{m.cost}</small>
                <small style={{ display: 'block', color: 'var(--muted)', fontFamily: 'var(--body)', fontSize: '12px', marginTop: '3px' }}>{m.items.join(' · ')}</small>
              </div>
              <div className="acts">
                <button className="btn line xs" onClick={() => loadMeal(m.id)}>Edit</button>
                <button className="btn xs" onClick={() => addToCart({ key: 'm:' + m.id, name: m.name, price: m.cost, kcal: m.kcal, pro: m.pro, fibre: m.fibre, slot: 'Built by you' })}>Add to cart</button>
                <button className="iconbtn" aria-label={`Delete ${m.name}`} onClick={() => deleteMeal(m.id)}>&times;</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function PlannerSection() {
  const { plan, setPlanSlot, copyMonday, clearPlan, fillPlan, targets, addToCart, toast, saved, savedMeals, setOpenModal, setPickTarget } = useStore();
  const ref = targets || REF_DAY;
  const todayName = () => DAYS[(new Date().getDay() + 6) % 7];

  const planItem = (e: PlanEntry | null) => {
    if (!e) return null;
    if (e.type === 'dish') { const m = MENU.find((x) => x.id === e.id); return m && { name: m.n, kcal: m.kcal, pro: m.pro, fibre: fibreOf(m), price: m.p, key: 'd:' + m.id }; }
    const m = savedMeals.find((x) => x.id === e.id);
    return m && { name: m.name, kcal: m.kcal, pro: m.pro, fibre: m.fibre, price: m.cost, key: 'm:' + m.id };
  };

  const dayTotals = (day: string) => {
    return MEALSLOTS.reduce((a, [k]) => {
      const it = planItem(plan[day][k as keyof typeof plan[string]]);
      return it ? { kcal: a.kcal + it.kcal, pro: a.pro + +it.pro, fibre: a.fibre + +it.fibre, price: a.price + it.price, n: a.n + 1 } : a;
    }, { kcal: 0, pro: 0, fibre: 0, price: 0, n: 0 });
  };

  return (
    <section>
      <div className="eyebrow">Plan the week</div>
      <h3 style={{ fontSize: '26px', marginBottom: '8px' }}>Your week</h3>
      <p className="sub" style={{ marginBottom: '16px' }}>
        Set breakfast, lunch and dinner for each day. Each day shows what it adds up to against your targets, and you can push a whole day into the cart in one tap.
      </p>
      <div className="rowend" style={{ marginBottom: '20px' }}>
        <button className="btn line sm" onClick={copyMonday}>Copy Monday to every day</button>
        <button className="btn line sm" onClick={fillPlan}>Fill gaps from my saved dishes</button>
        <button className="btn line sm" onClick={clearPlan}>Clear the week</button>
      </div>
      <div className="box" style={{ marginBottom: '20px' }}><div className="box-b tight" id="pl-summary"><PlanSummary dayTotals={dayTotals} targets={targets} /></div></div>
      <div className="plan-grid" id="planner">
        {DAYS.map((day) => {
          const t = dayTotals(day);
          const isToday = day === todayName();
          return (
            <div className={`day${isToday ? ' today' : ''}`} key={day}>
              <div className="day-h">
                <h4>{day}{isToday ? ' <span className="label" style="color:var(--brand)">today</span>' : ''}</h4>
                <span className="kc num">{t.n ? `${t.kcal} kcal · ${t.pro.toFixed(0)} g P` : 'empty'}</span>
              </div>
              {MEALSLOTS.map(([k, lab]) => {
                const it = planItem(plan[day][k as keyof typeof plan[string]]);
                return (
                  <div className="slot" key={k}>
                    <span className="sl">{lab}</span>
                    {it ? (
                      <>
                        <span className="nmw"><b>{it.name}</b><small>{it.kcal} kcal · {it.pro} g protein · ₹{it.price}</small></span>
                        <button className="rm" onClick={() => setPlanSlot(day, k, null)} aria-label={`Clear ${lab} on ${day}`}>&times;</button>
                      </>
                    ) : (
                      <button className="addslot" onClick={() => { setPickTarget({ day, slot: k }); setOpenModal('pick'); }}>+ Add {lab.toLowerCase()}</button>
                    )}
                  </div>
                );
              })}
              <div className="day-f">
                <div className="bars">
                  <div className="tinylab"><span>Energy</span><b>{pct(t.kcal, ref.kcal)}%</b></div>
                  <div className="tinybar"><i style={{ width: `${clamp(pct(t.kcal, ref.kcal), 0, 100)}%`, background: 'var(--brand)' }} /></div>
                  <div className="tinylab" style={{ marginTop: '6px' }}><span>Protein</span><b>{pct(t.pro, ref.pro)}%</b></div>
                  <div className="tinybar"><i style={{ width: `${clamp(pct(t.pro, ref.pro), 0, 100)}%`, background: 'var(--pro)' }} /></div>
                </div>
                <button className="btn xs" disabled={!t.n} onClick={() => {
                  let n = 0;
                  MEALSLOTS.forEach(([k, lab]) => {
                    const it = planItem(plan[day][k as keyof typeof plan[string]]);
                    if (!it) return;
                    addToCart({ key: it.key, name: it.name, price: it.price, kcal: it.kcal, pro: it.pro, fibre: it.fibre, slot: `${day} · ${lab}` });
                    n++;
                  });
                  toast(`${n} meal${n > 1 ? 's' : ''} from ${day} added to the cart`);
                }}>Send to cart</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PlanSummary({ dayTotals, targets }: { dayTotals: (d: string) => any; targets: any }) {
  const ref = targets || REF_DAY;
  const tot = DAYS.reduce((a, d) => {
    const t = dayTotals(d);
    return { kcal: a.kcal + t.kcal, pro: a.pro + t.pro, fibre: a.fibre + t.fibre, price: a.price + t.price, n: a.n + t.n };
  }, { kcal: 0, pro: 0, fibre: 0, price: 0, n: 0 });
  const filledDays = DAYS.filter((d) => dayTotals(d).n).length;

  if (!tot.n) {
    return <div style={{ fontSize: '14px', color: 'var(--ink-2)' }}>Nothing planned yet. Add a meal to any day and this fills in — the average day, what it costs, and how close it lands to your targets.</div>;
  }

  const avgK = Math.round(tot.kcal / filledDays), avgP = tot.pro / filledDays, avgF = tot.fibre / filledDays;
  return (
    <>
      <div className="subgrid">
        <div className="subbox"><span className="label">Meals planned</span><span className="v">{tot.n}</span></div>
        <div className="subbox"><span className="label">Days covered</span><span className="v">{filledDays} / 7</span></div>
        <div className="subbox tint"><span className="label">Average day</span><span className="v">{avgK} kcal</span></div>
        <div className="subbox tint"><span className="label">Average protein</span><span className="v">{avgP.toFixed(0)} g</span></div>
        <div className="subbox"><span className="label">Average fibre</span><span className="v">{avgF.toFixed(0)} g</span></div>
        <div className="subbox"><span className="label">Week&apos;s cost</span><span className="v">{rupee(tot.price)}</span></div>
      </div>
      <p className="fineprint" style={{ marginTop: '14px' }}>
        {targets
          ? `An average planned day sits at ${pct(avgK, ref.kcal)}% of your energy target and ${pct(avgP, ref.pro)}% of your protein target. The rest is whatever you eat outside of us.`
          : `Measured against a 2,000 kcal reference day.`}
      </p>
    </>
  );
}
