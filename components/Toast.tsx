'use client';

import { useStore } from '@/lib/store';
import { useEffect } from 'react';

export function Toast() {
  const { toastVisible, toastMsg } = useStore();
  return (
    <div className={`toast${toastVisible ? ' on' : ''}`}>{toastMsg}</div>
  );
}

export function Totop() {
  useEffect(() => {
    const handler = () => {
      const el = document.getElementById('totop');
      if (el) el.classList.toggle('on', window.scrollY > 620);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <button
      id="totop"
      className="totop"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    />
  );
}

export function Tray() {
  const { compare, clearCompare, setOpenModal } = useStore();
  if (!compare.length) return null;
  const { MENU } = require('@/lib/menu-data');
  const names = compare.map((id: string) => MENU.find((m: any) => m.id === id).n).join('  vs  ');
  return (
    <div className="tray on">
      <span className="label">Compare</span>
      <span className="names">{names}</span>
      <button className="btn sm" disabled={compare.length < 2} onClick={() => setOpenModal('cmp')}>Show</button>
      <button className="btn sm line" onClick={clearCompare}>Clear</button>
    </div>
  );
}
