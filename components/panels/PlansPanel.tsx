'use client';

import { useStore } from '@/lib/store';
import { MEAL_OPTS, DAY_OPTS, DUR_OPTS } from '@/lib/content';
import { rupee, pct } from '@/lib/utils-content';
import { useState } from 'react';

export default function PlansPanel() {
  const { panel, sub, toggleSubMeal, setSubDays, setSubDur, targets, toast } = useStore();
  if (panel !== 'plans') return null;

  const meals = MEAL_OPTS.filter((m) => sub.meals.includes(m.id));
  const dur = DUR_OPTS.find((d) => d.v === sub.dur)!;
  const perDay = meals.reduce((a, m) => a + m.pm, 0);
  const days = Math.round(sub.days * dur.weeks) || 1;
  const gross = perDay * days;
  const net = Math.round(gross * (1 - dur.off));
  const mealCount = meals.length * days;
  const avgK = meals.reduce((a, m) => a + (m.id === 'breakfast' ? 430 : 480), 0);
  const avgP = meals.reduce((a, m) => a + (m.id === 'breakfast' ? 26 : 33), 0);

  return (
    <section className="panel on" id="p-plans">
      <div className="eyebrow">Subscriptions</div>
      <h2 className="sec-h">Eat like this on a schedule</h2>
      <p className="sub">
        Pick the meals you want covered, how many days a week, and for how long. Longer plans cost less per meal. Cancel or pause any time.
      </p>

      <div style={{ marginTop: '34px' }}>
        <div className="step-h"><span className="step-n">1</span><h4>Which meals?</h4></div>
        <div className="pgrid">
          {MEAL_OPTS.map((m) => (
            <button key={m.id} className="pcard" aria-pressed={sub.meals.includes(m.id)} onClick={() => toggleSubMeal(m.id)}>
              <h4>{m.n}</h4><p>{m.d}</p>
              <span className="num" style={{ display: 'block', marginTop: '12px', fontSize: '15px', fontWeight: 500 }}>from ₹{m.pm} / meal</span>
            </button>
          ))}
        </div>

        <div className="step-h"><span className="step-n">2</span><h4>How many days a week?</h4></div>
        <div className="pgrid">
          {DAY_OPTS.map((d) => (
            <button key={d.v} className="pcard" aria-pressed={sub.days === d.v} onClick={() => setSubDays(d.v)}>
              <h4>{d.n}</h4><p>{d.d}</p>
            </button>
          ))}
        </div>

        <div className="step-h"><span className="step-n">3</span><h4>For how long?</h4></div>
        <div className="pgrid">
          {DUR_OPTS.map((d) => (
            <button key={d.v} className="pcard" aria-pressed={sub.dur === d.v} onClick={() => setSubDur(d.v)}>
              <h4>{d.n}{(d as any).tag ? <span className="tag warm" style={{ marginLeft: '8px', fontSize: '11px', padding: '3px 9px' }}>{(d as any).tag}</span> : ''}</h4>
              <p>{d.d}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="two">
        <div className="box">
          <div className="box-h"><h3>What&apos;s included</h3></div>
          <div className="box-b">
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14.5px', color: 'var(--ink-2)' }}>
              <li>Rotating menu — you won&apos;t eat the same bowl twice in a week</li>
              <li>Swap any dish the day before, veg or non-veg</li>
              <li>Macros for every delivery sent to your phone</li>
              <li>Delivery within the service window you pick</li>
              <li>Pause for travel without losing days</li>
            </ul>
            <div className="tags" style={{ marginTop: '20px' }}>
              <span className="tag ok">No lock-in</span>
              <span className="tag">Swap any dish</span>
              <span className="tag flat">Allergen notes included</span>
            </div>
          </div>
        </div>
        <div className="box dark" id="s-out">
          <div className="box-h"><h3>Your plan</h3><span className="label" style={{ color: 'rgba(255,255,255,.6)' }}>Summary</span></div>
          <div className="box-b">
            {meals.length === 0 ? (
              <div className="empty" style={{ color: 'rgba(255,255,255,.66)' }}>Pick at least one meal to see pricing.</div>
            ) : (
              <>
                <div className="tline"><span>Meals</span><b>{meals.map((m) => m.n).join(', ')}</b></div>
                <div className="tline"><span>Schedule</span><b>{sub.days} days a week · {dur.n.toLowerCase()}</b></div>
                <div className="tline"><span>Total meals</span><b className="num">{mealCount}</b></div>
                <div className="tline"><span>Per day</span><b className="num">{rupee(perDay)}</b></div>
                {dur.off ? <div className="tline"><span>Plan discount</span><b className="num">−{rupee(gross - net)}</b></div> : null}
                <div className="tline"><span>Per meal, effective</span><b className="num">{rupee(net / mealCount)}</b></div>
                <div className="tline tot"><span>Total</span><b className="num">{rupee(net)}</b></div>
                <div className="note" style={{ marginTop: '18px' }}>
                  <b>What this covers daily</b>
                  About {avgK} kcal and {avgP} g protein from us{targets ? `, which is ${pct(avgK, targets.kcal)}% of your energy and ${pct(avgP, targets.pro)}% of your protein target. The rest is yours to fill.` : '. Set your daily targets to see what share of your day that is.'}
                </div>
                <button className="btn warm full" style={{ marginTop: '16px' }} onClick={() => toast(`Plan started — ${rupee(net)} (demo, no payment taken)`)}>Start this plan</button>
                <p className="fineprint" style={{ color: 'rgba(255,255,255,.58)' }}>Our team will reach out to you. No payment is taken. Pause or cancel any time in the live product.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
