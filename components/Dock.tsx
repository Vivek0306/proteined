'use client';

import { useStore } from '@/lib/store';
import { rupee } from '@/lib/utils-content';

export default function Dock() {
  const { targets, cart, cartSum, go, setDrawerOpen, setOpenModal } = useStore();
  const cartCount = cart.reduce((a, i) => a + i.qty, 0);
  const k = cartSum((i) => i.kcal);
  const p = cartSum((i) => +i.pro);

  return (
    <div className="dock">
      <div className="dock-in">
        {targets ? (
          <div className="gauges">
            <div className="g">
              <div className="gl">
                <span>Energy</span>
                <b><span>{k}</span> / <span>{targets.kcal}</span></b>
              </div>
              <div className="track">
                <i
                  className={`fill${k > targets.kcal * 1.05 ? ' over' : ''}`}
                  style={{ width: `${Math.min(100, (k / targets.kcal) * 100)}%` }}
                />
              </div>
            </div>
            <div className="g">
              <div className="gl">
                <span>Protein</span>
                <b><span>{p.toFixed(0)}</span> / <span>{targets.pro}</span> g</b>
              </div>
              <div className="track">
                <i
                  className="fill"
                  style={{ width: `${Math.min(100, (p / targets.pro) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="setup">
            No targets set yet.{' '}
            <u onClick={() => go('calc')}>Work out your daily targets</u>{' '}
            to track meals against them.
          </div>
        )}
        <button className="cartbtn" onClick={() => setDrawerOpen(true)}>
          Cart <i>{cartCount}</i>
        </button>
      </div>
    </div>
  );
}
