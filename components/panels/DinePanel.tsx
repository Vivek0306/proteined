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
  <div className="box-h"><h3>Order from</h3></div>

  <div className="box-b">
    <div className="flex flex-col gap-3">

      <a href="SWIGGY_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[14px] border border-[#f0d8d2] bg-[#fff8f6] px-4 py-3.5 no-underline transition-all hover:-translate-y-0.5 hover:shadow-sm">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#ff6b55] text-[15px] font-bold text-white">S</span>
          <span className="flex flex-col gap-0.5">
            <b className="text-[15px] text-ink">Swiggy</b>
            <small className="text-[12px] text-muted">Order for delivery</small>
          </span>
        </span>
        <span className="text-[18px] text-[#ff6b55]">↗</span>
      </a>

      <a href="ZOMATO_URL" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[14px] border border-[#f0d7dc] bg-[#fff8fa] px-4 py-3.5 no-underline transition-all hover:-translate-y-0.5 hover:shadow-sm">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#e23744] text-[15px] font-bold text-white">Z</span>
          <span className="flex flex-col gap-0.5">
            <b className="text-[15px] text-ink">Zomato</b>
            <small className="text-[12px] text-muted">Order for delivery</small>
          </span>
        </span>
        <span className="text-[18px] text-[#e23744]">↗</span>
      </a>

      <a href="https://ownly.food/courtroom" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-[14px] border border-pink-200 bg-pink-50 px-4 py-3.5 no-underline transition-all hover:-translate-y-0.5 hover:shadow-sm">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[rgb(236_72_153_/_80%)] text-[14px] font-bold text-white">O</span>
          <span className="flex flex-col gap-0.5">
            <b className="text-[15px] text-ink">Ownly</b>
            <small className="text-[12px] text-muted">Order directly from us</small>
          </span>
        </span>
        <span className="text-[18px] text-[rgb(236_72_153_/_80%)] ">↗</span>
      </a>

    </div>
  </div>
</div>
          <div className="box">
            <div className="box-h">
              <h3>Find us</h3>
            </div>

            <div className="box-b">
              <p className="contact">
                {SHOP.addressLines.map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < SHOP.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </p>

              <div
                style={{
                  marginTop: '18px',
                  overflow: 'hidden',
                  borderRadius: '12px',
                }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8555000283395!2d77.6070246!3d12.917007399999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15a26c949b53%3A0x6d109829495e3c68!2sProteined!5e0!3m2!1sen!2sin!4v1786947925921!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{
                    border: 0,
                  }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Proteined location"
                />
              </div>

              <div
                className="tags"
                style={{ marginTop: '18px' }}
              >
                <span className="tag flat">
                  {SHOP.fssai}
                </span>

                <span className="tag ok">
                  Dine-in
                </span>

                <span className="tag">
                  Takeaway
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="box">
          <div className="box-h"><h3>Get in Touch</h3></div>
          <div className="box-b">
            <div className="fg"><label className="label" htmlFor="r-name">Name</label><input id="r-name" type="text" placeholder="Your name" /></div>
            <div className="fg"><label className="label" htmlFor="r-phone">Phone</label><input id="r-phone" type="tel" placeholder="10-digit mobile" inputMode="tel" /></div>
            <div className="fg"><label className="label" htmlFor="r-message">Message</label><textarea id="r-message" placeholder="Enter message" /></div>
            {/* <div className="pair">
              <div className="fg"><label className="label" htmlFor="r-date">Date</label><input id="r-date" type="date" /></div>
              <div className="fg"><label className="label" htmlFor="r-people">People</label><input id="r-people" type="number" defaultValue={2} min={1} max={20} inputMode="numeric" /></div>
            </div> */}
            {/* <div className="fg"><label className="label" htmlFor="r-slot">Sitting</label>
              <select id="r-slot">
                <option>Breakfast · 8:00–10:00</option>
                <option selected>Lunch · 12:00–15:00</option>
                <option>Dinner · 18:00–22:00</option>
              </select>
            </div> */}
            <button className="btn full" onClick={() => {
              const n = (document.getElementById('r-name') as HTMLInputElement).value.trim();
              if (!n) { toast('Add a name so we know who to hold the table for'); return; }
              toast(`Table requested for ${n} — we will call to confirm`);
            }}>Request table</button>
            <p className="fineprint">Have queries? Get in touch with us.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
