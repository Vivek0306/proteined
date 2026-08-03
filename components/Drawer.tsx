'use client';

import { useStore } from '@/lib/store';
import { rupee, esc } from '@/lib/utils-content';
import { pct } from '@/lib/utils-content';

export default function Drawer() {
  const { drawerOpen, setDrawerOpen, cart, cartSum, changeQty, removeFromCart, targets, go, clearCart, setOpenModal, toast } = useStore();

  if (!drawerOpen) return null;

  const dayK = cartSum((i) => i.kcal);
  const dayP = cartSum((i) => +i.pro);
  const dayF = cartSum((i) => +(i.fibre || 0));

  const dayVerdict = (k: number, p: number) => {
    if (!targets) return '';
    const kp = k / targets.kcal, pp = p / targets.pro;
    if (kp > 1.1) return 'This is above your energy target for the day. Nothing wrong with that on a heavy training day — just worth knowing.';
    if (pp >= 0.9 && kp <= 1.05) return 'Protein is on target and energy is within range. This is the shape you are after.';
    if (pp < 0.6) return 'Protein is running low for the day. A wrap or a rice bowl would close most of the gap.';
    return 'On track. There is room left in the day if you want to add a breakfast or a snack.';
  };

  return (
    <>
      <div className="scrim on" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer on" aria-label="Cart">
        <div className="dr-h">
          <h3>Your cart</h3>
          <button onClick={() => setDrawerOpen(false)} aria-label="Close cart">&times;</button>
        </div>
        <div className="dr-b">
          {cart.length === 0 ? (
            <div className="empty">
              Nothing here yet.<br />
              Add something from the menu, build a meal, or send a day from your week plan.
            </div>
          ) : (
            cart.map((i, ix) => (
              <div className="citem" key={ix}>
                <div className="slotlab">{i.slot}</div>
                <div className="t">
                  <b>{esc(i.name)}</b>
                  <span className="num">₹{i.price * i.qty}</span>
                  <button className="rm" onClick={() => removeFromCart(ix)} aria-label={`Remove ${i.name}`}>&times;</button>
                </div>
                <div className="m">{i.kcal} kcal · {i.pro} g protein{i.fibre ? ` · ${i.fibre} g fibre` : ''} each</div>
                <div className="qty">
                  <button onClick={() => changeQty(ix, -1)} aria-label="One fewer">−</button>
                  <b className="num">{i.qty}</b>
                  <button onClick={() => changeQty(ix, 1)} aria-label="One more">+</button>
                </div>
                {targets && (
                  <span className="tag warm" style={{ marginLeft: '9px', fontSize: '11.5px' }}>
                    {pct(i.kcal * i.qty, targets.kcal)}% energy · {pct(i.pro * i.qty, targets.pro)}% protein
                  </span>
                )}
              </div>
            ))
          )}
          {targets && cart.length > 0 && (
            <div className="box" style={{ marginTop: '16px' }}>
              <div className="box-b tight">
                <h4 style={{ fontSize: '16px', marginBottom: '10px' }}>Day total vs your targets</h4>
                <div className="tline">
                  <span className="nm"><i className="sw" style={{ background: 'var(--brand)' }} />Energy</span>
                  <b className="num">{dayK} / {targets.kcal} kcal</b>
                </div>
                <div className="tline">
                  <span className="nm"><i className="sw" style={{ background: 'var(--pro)' }} />Protein</span>
                  <b className="num">{dayP.toFixed(0)} / {targets.pro} g</b>
                </div>
                <div className="tline">
                  <span className="nm"><i className="sw" style={{ background: 'var(--fib)' }} />Fibre</span>
                  <b className="num">{dayF.toFixed(0)} / {targets.fibre} g</b>
                </div>
                <p style={{ fontSize: '12.5px', color: 'var(--muted)', marginTop: '10px' }}>{dayVerdict(dayK, dayP)}</p>
              </div>
            </div>
          )}
          {!targets && cart.length > 0 && (
            <div className="box tint" style={{ marginTop: '16px' }}>
              <div className="box-b tight" style={{ fontSize: '13px', textAlign: 'center', color: 'var(--brand)' }}>
                <u style={{ cursor: 'pointer' }} onClick={() => { setDrawerOpen(false); go('calc'); }}>
                  Set your daily targets
                </u>{' '}
                to see how this stacks up.
              </div>
            </div>
          )}
        </div>
        <div className="dr-f">
          <div className="tline tot">
            <span className="nm">Total</span>
            <b className="num">{rupee(cartSum((i) => i.price))}</b>
          </div>
          <button
            className="btn full"
            style={{ marginTop: '12px' }}
            onClick={() => {
              if (!cart.length) { toast('Your cart is empty'); return; }
              const tot = cartSum((i) => i.price);
              const k = cartSum((i) => i.kcal);
              const p = cartSum((i) => +i.pro);
              const n = cart.reduce((a, i) => a + i.qty, 0);
              const body = (
                <>
                  <p style={{ fontSize: '15px', marginBottom: '18px' }}>
                    That is <b>{n} item{n > 1 ? 's' : ''}</b> for <b className="num">{rupee(tot)}</b>. In the live site this would reach the kitchen and you would get a delivery window by text.
                  </p>
                  <div className="blocktitle">What you ordered</div>
                  <table className="ing-table">
                    <tbody>
                      {cart.map((i) => (
                        <tr key={i.key}>
                          <td>{esc(i.name)}{i.qty > 1 ? ` × ${i.qty}` : ''}</td>
                          <td>₹{i.price * i.qty}</td>
                        </tr>
                      ))}
                      <tr><td><b>Total</b></td><td><b>{rupee(tot)}</b></td></tr>
                    </tbody>
                  </table>
                  <div className="blocktitle" style={{ marginTop: '20px' }}>Nutrition in this order</div>
                  <div className="tags">
                    <span className="tag plain">{k} kcal</span>
                    <span className="tag">{p.toFixed(0)} g protein</span>
                    <span className="tag warm">{k ? ((p / k) * 100).toFixed(1) : 0} g/100 kcal</span>
                    {targets && <span className="tag plain">{pct(k, targets.kcal)}% of your day</span>}
                  </div>
                  <p className="fineprint">Demo build — no payment has been taken and no order has been sent.</p>
                </>
              );
              clearCart();
              setDrawerOpen(false);
              setOpenModal('done');
            }}
          >
            Place order
          </button>
          <p className="fineprint" style={{ textAlign: 'center' }}>Demo checkout — no payment is taken.</p>
        </div>
      </aside>
    </>
  );
}
