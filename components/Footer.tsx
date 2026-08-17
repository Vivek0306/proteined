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
            Bangalore, India
          </p>
          <p style={{ marginTop: '14px', fontSize: '13.5px' }}>
            Fuel up:{' '}
            <a className="num tel-link" href={`mailto:${SHOP.email}`} style={{ color: 'var(--champagne)' }}>
              {SHOP.email}
            </a>
          </p>
        </div>
        <div>
          <h4>Order</h4>
          <ul>
            <li><button onClick={() => go('menu')}>Full menu</button></li>
            {/* <li><button onClick={() => go('build')}>Build a meal</button></li> */}
            <li><button onClick={() => go('learn')}>Nutrition</button></li>
            <li><button onClick={() => go('plans')}>Subscribe</button></li>
            <li><button onClick={() => go('dine')}>Order Now</button></li>
          </ul>
        </div>
        {/* <div>
          <h4>Yours</h4>
          <ul>
            <li><button onClick={() => go('calc')}>Daily targets</button></li>
            <li><button onClick={() => go('you')}>Your space</button></li>
            <li><button onClick={() => go('talk')}>Talk to us</button></li>
            <li><button onClick={() => window.location.href = '/admin/login'}>Admin</button></li>
          </ul>
        </div> */}
        {/* <div>
          <h4>Kitchen</h4>
          <ul>
            <li><button onClick={() => setOpenGlossKey('sourcing')}>How we cost a dish</button></li>
            <li><button onClick={() => setOpenGlossKey('allergen')}>Allergen policy</button></li>
            <li><button onClick={() => setOpenGlossKey('oil')}>Our oil rule</button></li>
            <li><button onClick={() => setOpenGlossKey('fibre')}>About fibre</button></li>
          </ul>
        </div> */}
                <div>
          <p style={{maxWidth: '32ch',fontFamily: 'var(--disp)',fontSize: '22px',lineHeight: 1.25,color: '#fff',}}>
            Know your food.
            <br />
            <span style={{color: 'var(--champagne)'}}>Know your numbers.</span>
          </p>

          <p style={{maxWidth: '34ch',marginTop: '12px',fontSize: '13.5px',lineHeight: 1.6,opacity: 0.7,}}>
            Protein-forward meals with clear nutrition,
            honest portions, and no guesswork.
          </p>
        </div>
      </div>
      <div className="fbot">
        <span>{SHOP.legal}</span>
        <span>Know your food. Know your numbers. Eat better.</span>
      </div>
    </footer>
  );
}
