'use client';

import { TICKER } from '@/lib/content';
import { MENU } from '@/lib/menu-data';

export default function Ticker() {
  const items = [...TICKER, ...TICKER, `${MENU.length} dishes · all costed, all counted`];
  return (
    <div className="ticker">
      <div className="ticker-t">
        {items.map((t, i) => (
          <span key={i}>◆ {t}</span>
        ))}
      </div>
    </div>
  );
}
