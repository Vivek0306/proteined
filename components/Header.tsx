'use client';

import { useStore } from '@/lib/store';
import type { PanelId } from '@/lib/types';

const NAV_ITEMS: { id: PanelId; label: string }[] = [
  { id: 'home', label: 'Home' },
  // { id: 'calc', label: 'Daily Targets' },
  { id: 'menu', label: 'Menu' },
  // { id: 'build', label: 'Build a Meal' },
  // { id: 'you', label: 'Your Space' },
  { id: 'learn', label: 'Nutrition' },
  { id: 'plans', label: 'Subscribe' },
  { id: 'dine', label: 'Order Now' },
  // { id: 'talk', label: 'Talk to Us' },
];

export default function Header() {
  const { panel, go } = useStore();
  return (
    <header>
      <div className="bar">
        <a
          href="#"
          className="logo"
          onClick={(e) => { e.preventDefault(); go('home'); }}
        >
          <b>Proteined</b>
          <small>Burgers . Wraps . Bowls</small>
        </a>
        <div className="navwrap">
          <nav aria-label="Sections">
            {NAV_ITEMS.map((item) => {
              return item.id === 'dine' ? (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className='btn warm'
                  aria-current={panel === item.id ? 'true' : 'false'}
                >
                  {item.label}
                </button>
              ) : (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  aria-current={panel === item.id ? 'true' : 'false'}
                >
                  {item.label}
                </button>
              );
            })}

          </nav>
        </div>
      </div>
    </header>
  );
}
