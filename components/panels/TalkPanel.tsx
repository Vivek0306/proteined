'use client';

import { useStore } from '@/lib/store';
import { SHOP, FIX_OPTIONS, RATE_ROWS } from '@/lib/content';
import { esc } from '@/lib/utils-content';
import { useState } from 'react';

export default function TalkPanel() {
  const { panel, go, fb, setFbRate, toggleFbFix, clearFb, setOpenModal, toast } = useStore();
  if (panel !== 'talk') return null;

  const [docketNo] = useState(() => '#' + String(1000 + Math.floor(Math.random() * 8999)));

  return (
    <section className="panel on" id="p-talk">
      <div className="eyebrow">Tell the kitchen</div>
      <h2 className="sec-h">Talk to Us</h2>
      <p className="sub">
        We would rather hear it from you than read it in a review. Fill in the docket below — it prints out on our side exactly the way you filled it in.
      </p>

      <div className="reachgrid" style={{ margin: '26px 0 34px' }}>
        <a className="reach" href={`tel:${SHOP.phoneDial}`}>
          <span className="ic"><svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.6a2 2 0 01-.5 2.1L8.1 9.7a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.8.3 1.7.6 2.6.7a2 2 0 011.9 2.2z" /></svg></span>
          <span><b>Call the counter</b><span>{SHOP.phoneDisplay}</span></span>
        </a>
        <a className="reach" href={`https://wa.me/${SHOP.whatsapp}`} target="_blank" rel="noopener">
          <span className="ic"><svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.2-5.2A8.5 8.5 0 1121 11.5z" /></svg></span>
          <span><b>WhatsApp us</b><span>Fastest for order questions</span></span>
        </a>
        <button className="reach" onClick={() => {
          document.getElementById('fb-docket')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setTimeout(() => document.getElementById('fb-topic')?.focus(), 400);
        }}>
          <span className="ic"><svg viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z" /></svg></span>
          <span><b>Fill the docket</b><span>Ratings and what to fix</span></span>
        </button>
        <button className="reach" onClick={() => go('dine')}>
          <span className="ic"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.4-7-10a7 7 0 0114 0c0 5.6-7 10-7 10z" /><circle cx="12" cy="11" r="2.6" /></svg></span>
          <span><b>Come and say it</b><span>Counter hours and address</span></span>
        </button>
      </div>

      <div className="two" style={{ alignItems: 'start' }}>
        <div className="docket" id="fb-docket">
          <div className="docket-in">
            <div className="docket-h">
              <b>Kitchen Docket</b>
              <span>Customer feedback · {docketNo}</span>
            </div>

            <div className="fg"><span className="label">What&apos;s this about?</span>
              <select id="fb-topic">
                <option value="">Pick one</option>
                <option>A dish — taste, portion or temperature</option>
                <option>Delivery — timing or packaging</option>
                <option>This website or the app</option>
                <option>A subscription</option>
                <option>The dine-in counter</option>
                <option>Nutrition information</option>
                <option>Something good — pass it on</option>
                <option>Something else</option>
              </select>
            </div>

            <div style={{ margin: '18px 0 6px' }}><span className="label">Score us out of five</span></div>
            <div id="fb-rates">
              {RATE_ROWS.map((r) => (
                <div className="rate" key={r}>
                  <span className="rl">{r}</span>
                  <span className="rs">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        data-n={n}
                        className={fb.rates[r] && fb.rates[r] >= n ? 'on' : ''}
                        aria-label={`${n} out of 5 for ${r}`}
                        onClick={() => setFbRate(r, n)}
                      >★</button>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            <div className="fg" style={{ margin: '20px 0 0' }}><span className="label">What should we fix first?</span>
              <div className="chips" id="fb-fix" style={{ marginTop: '10px' }}>
                {FIX_OPTIONS.map((o) => (
                  <button
                    key={o}
                    className={`chip${fb.fix.has(o) ? '' : ''}`}
                    aria-pressed={fb.fix.has(o)}
                    onClick={() => toggleFbFix(o)}
                  >{o}</button>
                ))}
              </div>
            </div>

            <div className="fg" style={{ marginTop: '20px' }}>
              <label className="label" htmlFor="fb-text">In your own words</label>
              <textarea id="fb-text" placeholder="The Shogun Bowl arrived cold on Tuesday, and I would order the paneer version twice a week if it existed." />
            </div>

            <div className="pair">
              <div className="fg"><label className="label" htmlFor="fb-name">Name (optional)</label><input id="fb-name" type="text" placeholder="So we know who to thank" /></div>
              <div className="fg"><label className="label" htmlFor="fb-contact">Phone or email (optional)</label><input id="fb-contact" type="text" placeholder="Only if you want a reply" /></div>
            </div>

            <label className="opt" style={{ marginBottom: '16px' }}>
              <input type="checkbox" id="fb-back" />
              <b>Ask me to say more</b><span>Someone from the kitchen may call or message you about this.</span>
            </label>

            <button className="btn full" onClick={() => {
              const topic = (document.getElementById('fb-topic') as HTMLSelectElement).value;
              const text = (document.getElementById('fb-text') as HTMLTextAreaElement).value.trim();
              const rated = Object.keys(fb.rates).length;
              if (!topic && !text && !rated && !fb.fix.size) {
                toast('Tell us something first — a score, a tick, or a sentence');
                document.getElementById('fb-topic')?.focus();
                return;
              }
              setOpenModal('fb');
              clearFb();
              (document.getElementById('fb-topic') as HTMLSelectElement).value = '';
              (document.getElementById('fb-text') as HTMLTextAreaElement).value = '';
              (document.getElementById('fb-name') as HTMLInputElement).value = '';
              (document.getElementById('fb-contact') as HTMLInputElement).value = '';
              (document.getElementById('fb-back') as HTMLInputElement).checked = false;
            }}>Send the docket</button>
            <p className="fineprint" style={{ marginTop: '12px' }}>Demo build — nothing is transmitted. In the live site this lands on the kitchen printer and in the owner&apos;s inbox.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="box warm">
            <div className="box-h" style={{ background: 'transparent', borderColor: '#EADFC2' }}><h3>What we&apos;ve already changed</h3><span className="label">From dockets</span></div>
            <div className="box-b">
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14.5px', color: 'var(--ink-2)' }}>
                <li><b style={{ color: 'var(--ink)' }}>Added oil went on the label.</b><br />Three people asked how much oil was in the noodle bowls. Now it is printed in millilitres on every dish.</li>
                <li><b style={{ color: 'var(--ink)' }}>Soya chunks joined the builder.</b><br />26 g of protein for 172 kcal, asked for by vegetarians who were tired of paneer.</li>
                <li><b style={{ color: 'var(--ink)' }}>Sauce on the side, on request.</b><br />Requested by people watching sodium. Say the word when you order.</li>
              </ul>
            </div>
          </div>
          <div className="box">
            <div className="box-h"><h3>The two things we always answer</h3></div>
            <div className="box-b">
              <p style={{ fontSize: '14.5px', color: 'var(--ink-2)', marginBottom: '14px' }}><b style={{ color: 'var(--ink)' }}>An allergy question</b> gets a straight answer, including &ldquo;we can&apos;t serve you safely&rdquo; when that is the truth. Our kitchen is shared.</p>
              <p style={{ fontSize: '14.5px', color: 'var(--ink-2)' }}><b style={{ color: 'var(--ink)' }}>A wrong order</b> gets replaced or refunded on the same day. Send the docket or call — either works.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
