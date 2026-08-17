'use client';

import { useStore, MENU } from '@/lib/store';
import { TESTIMONIALS, VIDEO, computeDerived } from '@/lib/content';
import { esc } from '@/lib/utils-content';
import DishCard from '@/components/DishCard';

const { TOP_PRO, TOP_DENS, TOP_LIGHT } = computeDerived(MENU);

export default function HomePanel() {
  const { go, setOpenModal, toast } = useStore();
  const picks: [string, string][] = [
    [TOP_PRO, 'Most protein'],
    [TOP_DENS, 'Best per calorie'],
    [TOP_LIGHT, 'Lightest'],
  ];

  return (
    <section className="panel on" id="p-home">
      <div className="hero">
        <div className="hero-in">
          <div>
            <div className="eyebrow">Restaurant &amp; Meal Subscription Platform</div>
            <h1>Order in your pyjamas.<br /><em>Hit your protein anyway.</em></h1>
            <p className="lede">
              Every dish is built around a protein target first, then made to taste like something you would actually order on a Friday. Calories and grams printed on everything — no guesswork, no lectures.
            </p>
            <div className="hero-cta">
              <button className="btn warm" onClick={() => go('calc')}>Work out my targets</button>
              <button className="btn ghost" onClick={() => go('menu')}>Browse the menu</button>
            </div>
            <div className="hero-stats">
              <div><b className="num">25-36g</b><span>Protein / dish</span></div>
              <div><b className="num">370-525</b><span>Kcal / dish</span></div>
              <div><b className="num">₹179+</b><span>Starting price</span></div>
              <div><b className="num">{MENU.length}</b><span>Dishes costed</span></div>
            </div>
          </div>

          <div className="vcard">
            <button
              className="vposter"
              aria-label={`Play: ${VIDEO.title}`}
              onClick={() => setOpenModal('vid')}
            >
              {VIDEO.youtubeId && (
                <img
                  src={`https://i.ytimg.com/vi/${VIDEO.youtubeId}/hqdefault.jpg`}
                  alt=""
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              )}
              <span className="grain" />
              <span className="kick">{VIDEO.kick}</span>
              <span className="play" />
              <span className="rt">{VIDEO.runtime}</span>
            </button>
            <div className="vmeta">
              <h3>{VIDEO.title}</h3>
              <p>{VIDEO.blurb}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="trust">
        <div className="trust-in">
          <div>
            <span className="ic">
              <svg viewBox="0 0 24 24"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>
            </span>
            <div><b>Every gram recorded</b><span>Macros and portion weight on all dishes</span></div>
          </div>
          <div>
            <span className="ic">
              <svg viewBox="0 0 24 24"><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z" /></svg>
            </span>
            <div><b>ICMR-NIN standard</b><span>Indian reference values, not imported guesses</span></div>
          </div>
          <div>
            <span className="ic">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
            </span>
            <div><b>Three service windows</b><span>Breakfast, lunch and dinner, daily</span></div>
          </div>
          <div>
            <span className="ic">
              <svg viewBox="0 0 24 24"><path d="M20 6H4a1 1 0 00-1 1v3a2.5 2.5 0 010 5v3a1 1 0 001 1h16a1 1 0 001-1v-3a2.5 2.5 0 010-5V7a1 1 0 00-1-1z" /><path d="M12 6v12" strokeDasharray="2 3" /></svg>
            </span>
            <div><b>No lock-in</b><span>Pause or cancel a plan in 2 days notice</span></div>
          </div>
        </div>
      </div>

      <div className="stack" style={{ paddingTop: '52px' }}>
        <section>
          <div className="eyebrow">Why the protein angle</div>
          <h2 className="sec-h">Most of us eat enough.<br />Fewer of us eat enough protein.</h2>
          <p className="sub" style={{ marginBottom: '24px' }}>
            Indian diets are typically carb-centered, so energy tends to land while protein falls short — and it falls shorter still for anyone lifting, cutting or working long shifts. Our menu closes that gap at a normal takeaway price, and shows you the maths while it does it.
          </p>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(268px,1fr))' }}>
            <div className="box"><div className="box-b">
              <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>Numbers on every dish</h4>
              <p style={{ fontSize: '14px', color: 'var(--ink-2)' }}>Kcal, protein, carbs, fat and portion weight — plus the full ingredient list with quantities and an allergen read-out.</p>
            </div></div>
            <div className="box"><div className="box-b">
              <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>Targets that follow you</h4>
              <p style={{ fontSize: '14px', color: 'var(--ink-2)' }}>Set your daily targets once. The gauge at the bottom of the screen tracks what you have added against them, all day.</p>
            </div></div>
            <div className="box"><div className="box-b">
              <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>Eat for the goal</h4>
              <p style={{ fontSize: '14px', color: 'var(--ink-2)' }}>Whether you’re training, cutting, or simply trying to eat better, choose meals that work for what you're trying to achieve.</p>
            </div></div>
          </div>
        </section>

        {/* Comment out for future-feature    */}
        {/* <section>
          <div className="eyebrow">Today&apos;s standouts</div>
          <h2 className="sec-h">Three ways in</h2>
          <p className="sub" style={{ marginBottom: '24px' }}>
            Picked automatically from the live menu — most protein, best protein per calorie, and the lightest thing we make.
          </p>
          <div className="grid">
            {picks.map(([id, label]) => {
              const dish = MENU.find((m) => m.id === id)!;
              return <DishCard key={id} dish={dish} flagOverride={label} />;
            })}
          </div>
        </section> */}

        {/* Comment out for future-feature    */}
        {/* <section>
          <div className="eyebrow">Us versus the usual</div>
          <h2 className="sec-h">What you normally can&apos;t find out</h2>
          <p className="sub" style={{ marginBottom: '24px' }}>Not a dig at anyone — most kitchens simply never had a reason to publish this.</p>
          <div className="tblwrap">
            <table className="tbl">
              <thead><tr><th>What you get</th><th>Proteined</th><th>Typical takeaway</th><th>Typical &ldquo;healthy&rdquo; bowl</th></tr></thead>
              <tbody>
                <tr><td>Protein printed per dish</td><td className="yes">Yes</td><td className="no">No</td><td className="yes">Sometimes</td></tr>
                <tr><td>Carbs, fat and portion weight</td><td className="yes">Yes</td><td className="no">No</td><td className="no">Rarely</td></tr>
                <tr><td>Added cooking oil, in millilitres</td><td className="yes">Yes</td><td className="no">No</td><td className="no">No</td></tr>
                <tr><td>Full ingredient list with quantities</td><td className="yes">Yes</td><td className="no">No</td><td className="no">No</td></tr>
                <tr><td>Your share of the day, calculated</td><td className="yes">Yes</td><td className="no">No</td><td className="no">No</td></tr>
                <tr><td>Tastes like a Friday order</td><td className="yes">Yes</td><td className="yes">Yes</td><td className="no">Debatable</td></tr>
              </tbody>
            </table>
          </div>
        </section> */}

        <section>
          <div className="eyebrow">What people say</div>
          <h2 className="sec-h">Regulars</h2>
          <p className="sub" style={{ marginBottom: '24px' }}>
            Edit these in the <code style={{ fontFamily: 'var(--mono)', fontSize: '13px', background: 'var(--sand)', padding: '2px 7px', borderRadius: '5px' }}>TESTIMONIALS</code> list near the top of the script — see the comment there.
          </p>
          <div className="tgrid">
            {TESTIMONIALS.map((t, i) => (
              <figure className="quote" key={i}>
                <div className="stars" aria-label={`${t.stars} out of 5`}>{'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}</div>
                <p>{t.quote}</p>
                <figcaption className="who">
                  <span className="av">{t.initials}</span>
                  <span><b>{t.name}</b><span>{t.subtitle}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <div className="news">
            <div>
              <h3>Get the weekly menu and macros</h3>
              <p>One message a week: what is on rotation, what changed, and the numbers for anything new. No offers, no nagging.</p>
            </div>
            <div className="nform">
              <input
                type="email"
                placeholder="you@email.com"
                aria-label="Email address"
                id="nl-mail"
              />
              <button
                className="btn warm"
                onClick={() => {
                  const v = (document.getElementById('nl-mail') as HTMLInputElement).value.trim();
                  if (!/.+@.+\..+/.test(v)) { toast('That email address does not look right'); return; }
                  (document.getElementById('nl-mail') as HTMLInputElement).value = '';
                  toast('Signed up — weekly menu and macros on the way');
                }}
              >
                Sign me up
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
