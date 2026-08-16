'use client';

import { useStore } from '@/lib/store';
import { SHOP } from '@/lib/content';

export default function Footer() {
  const { go, setOpenGlossKey } = useStore();
  return (
    <footer>
      <div className="fgrid">
        <div>
          <div style={{ fontFamily: 'var(--disp)', fontWeight: 700, fontSize: '23px', color: '#fff', textTransform: 'uppercase', letterSpacing: '-.03em' }}>Proteined</div>
          <div className="script" style={{ fontSize: '15px', color: 'var(--champagne)', marginBottom: '14px' }}>Burgers . Wraps . Bowls</div>
          <p style={{ maxWidth: '36ch', fontSize: '13.5px', lineHeight: 1.6 }}>
            A Kerala cloud kitchen and counter that prints the numbers on everything it cooks.
          </p>
          <p style={{ marginTop: '14px', fontSize: '13.5px' }}>
            Fuel up:{' '}
            <a className="num tel-link" href={`tel:${SHOP.phoneDial}`} style={{ color: 'var(--champagne)' }}>
              {SHOP.phoneDisplay}
            </a>
          </p>
        </div>
        <div>
          <h4>Order</h4>
          <ul>
            <li><button onClick={() => go('menu')}>Full menu</button></li>
            <li><button onClick={() => go('build')}>Build a meal</button></li>
            <li><button onClick={() => go('plans')}>Subscriptions</button></li>
            <li><button onClick={() => go('dine')}>Dine in</button></li>
          </ul>
        </div>
        <div>
          <h4>Yours</h4>
          <ul>
            <li><button onClick={() => go('calc')}>Daily targets</button></li>
            <li><button onClick={() => go('you')}>Your space</button></li>
            <li><button onClick={() => go('talk')}>Talk to us</button></li>
            <li><button onClick={() => window.location.href = '/admin/login'}>Admin</button></li>
          </ul>
        </div>
        <div>
          <h4>Kitchen</h4>
          <ul>
            <li><button onClick={() => setOpenGlossKey('sourcing')}>How we cost a dish</button></li>
            <li><button onClick={() => setOpenGlossKey('allergen')}>Allergen policy</button></li>
            <li><button onClick={() => setOpenGlossKey('oil')}>Our oil rule</button></li>
            <li><button onClick={() => setOpenGlossKey('fibre')}>About fibre</button></li>
          </ul>
        </div>
      </div>
      <div className="fbot">
        <span>{SHOP.legal}</span>
        <span>Prototype build — dish art is illustrated placeholder work and checkout is simulated.</span>
      </div>
    </footer>
  );
}
