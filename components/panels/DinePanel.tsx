'use client';

import { useStore } from '@/lib/store';
import { SHOP, HOURS } from '@/lib/content';
import { useState } from 'react';

export default function DinePanel() {
  const { panel, toast } = useStore();
  if (panel !== 'dine') return null;

  return (
    <section className="panel on" id="p-dine">
      <div className="eyebrow">Dine in</div>
      <h2 className="sec-h">The counter</h2>
      <p className="sub">Same menu, same numbers, hot off the pass. Walk in or reserve a table below.</p>

      <div className="two" style={{ marginTop: '28px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="box">
            <div className="box-h"><h3>Hours of operation</h3></div>
            <div className="box-b">
              <ul className="hours">
                {HOURS.map((h, i) => (
                  <li key={i} className={h.shut ? 'shut' : ''}>
                    <span>{h.label}</span><span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="box">
            <div className="box-h"><h3>Find us</h3></div>
            <div className="box-b">
              <p className="contact" dangerouslySetInnerHTML={{ __html: SHOP.addressLines.join('<br>') }} />
              <div className="tags" style={{ marginTop: '18px' }}>
                <span className="tag flat">{SHOP.fssai}</span>
                <span className="tag ok">Counter seating</span>
                <span className="tag">Takeaway</span>
              </div>
            </div>
          </div>
        </div>

        <div className="box">
          <div className="box-h"><h3>Reserve a table</h3></div>
          <div className="box-b">
            <div className="fg"><label className="label" htmlFor="r-name">Name</label><input id="r-name" type="text" placeholder="Your name" /></div>
            <div className="fg"><label className="label" htmlFor="r-phone">Phone</label><input id="r-phone" type="tel" placeholder="10-digit mobile" inputMode="tel" /></div>
            <div className="pair">
              <div className="fg"><label className="label" htmlFor="r-date">Date</label><input id="r-date" type="date" /></div>
              <div className="fg"><label className="label" htmlFor="r-people">People</label><input id="r-people" type="number" defaultValue={2} min={1} max={20} inputMode="numeric" /></div>
            </div>
            <div className="fg"><label className="label" htmlFor="r-slot">Sitting</label>
              <select id="r-slot">
                <option>Breakfast · 8:00–10:00</option>
                <option selected>Lunch · 12:00–15:00</option>
                <option>Dinner · 18:00–22:00</option>
              </select>
            </div>
            <button className="btn full" onClick={() => {
              const n = (document.getElementById('r-name') as HTMLInputElement).value.trim();
              if (!n) { toast('Add a name so we know who to hold the table for'); return; }
              toast(`Table requested for ${n} — we will call to confirm`);
            }}>Request table</button>
            <p className="fineprint">Demo build — this form doesn&apos;t send anything yet. In the live site it would go to the counter&apos;s booking inbox.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
