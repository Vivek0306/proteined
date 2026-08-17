'use client';

import { StoreProvider, useStore } from '@/lib/store';
import Ticker from '@/components/Ticker';
import Header from '@/components/Header';
import Dock from '@/components/Dock';
import Drawer from '@/components/Drawer';
import Footer from '@/components/Footer';
import Modals from '@/components/Modals';
import { Toast, Totop, Tray } from '@/components/Toast';
import HomePanel from '@/components/panels/HomePanel';
import CalcPanel from '@/components/panels/CalcPanel';
import MenuPanel from '@/components/panels/MenuPanel';
import BuildPanel from '@/components/panels/BuildPanel';
import LearnPanel from '@/components/panels/LearnPanel';
import YouPanel from '@/components/panels/YouPanel';
import PlansPanel from '@/components/panels/PlansPanel';
import DinePanel from '@/components/panels/DinePanel';
import TalkPanel from '@/components/panels/TalkPanel';

function App() {
  const { panel } = useStore();
  return (
    <>
      <Ticker />
      <div className="checker" aria-hidden="true" />
      <Header />
      <main>
        {panel === 'home' && <HomePanel />}
        {panel === 'calc' && <CalcPanel />}
        {panel === 'menu' && <MenuPanel />}
        {panel === 'build' && <BuildPanel />}
        {panel === 'learn' && <LearnPanel />}
        {panel === 'you' && <YouPanel />}
        {panel === 'plans' && <PlansPanel />}
        {panel === 'dine' && <DinePanel />}
        {panel === 'talk' && <TalkPanel />}
      </main>
      <div className="checker thin" aria-hidden="true" />
      <Footer />
      {/* <Dock /> */}
      <Totop />
      <Tray />
      <Drawer />
      <Modals />
      <Toast />
    </>
  );
}

export default function Home() {
  return (
    <StoreProvider>
      <App />
    </StoreProvider>
  );
}
