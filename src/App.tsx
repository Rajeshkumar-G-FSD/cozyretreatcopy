import React, { useEffect, useState } from 'react';
import { SiteHeader } from './components/home/SiteHeader';
import { HomeHero } from './components/home/HomeHero';
import { Accommodation } from './components/home/Accommodation';
import { PlaceToBe } from './components/home/PlaceToBe';
import { InstagramFeed } from './components/home/InstagramFeed';
import { SiteFooter } from './components/home/SiteFooter';
import { ChatAssistant } from './components/assistant/ChatAssistant';
import { FoodMenuPage } from './components/menu/FoodMenuPage';
import { PropertyPage } from './components/stays/PropertyPage';
import { RETREAT, RETREAT_INN } from './components/stays/properties';
import { TravelsPage } from './components/services/TravelsPage';
import { TrekkingPage } from './components/services/TrekkingPage';
import { ManpowerPage } from './components/services/ManpowerPage';

// Hash routes keep the site working on any static host without rewrite rules.
const PAGES: Record<string, { title: string; render: () => React.ReactNode }> = {
  menu: { title: 'Food Menu', render: () => <FoodMenuPage /> },
  'retreat-inn': { title: 'Retreat Inn, Ketti Valley', render: () => <PropertyPage property={RETREAT_INN} /> },
  retreat: { title: 'Retreat, Mount Pleasant Ooty', render: () => <PropertyPage property={RETREAT} /> },
  travels: { title: 'Travels & Sightseeing', render: () => <TravelsPage /> },
  trekking: { title: 'Trekking & Campfire', render: () => <TrekkingPage /> },
  manpower: { title: 'Manpower Supply', render: () => <ManpowerPage /> },
};

const HOME_TITLE = 'Cozy Retreat | Visit Ooty';
const currentPage = () => {
  const key = window.location.hash.slice(1);
  return key in PAGES ? key : null;
};

export default function App() {
  const [page, setPage] = useState<string | null>(currentPage);

  useEffect(() => {
    const onHash = () => {
      const next = currentPage();
      // In-page anchors on a sub-page (e.g. #enquiry, #gallery) are handled there.
      if (!next && page && document.getElementById(window.location.hash.slice(1))) return;
      setPage(next);
      if (next) {
        window.scrollTo({ top: 0 });
        return;
      }
      // Wait for the home sections to render, then jump to the requested one.
      const id = window.location.hash.slice(1);
      requestAnimationFrame(() => {
        const el = id ? document.getElementById(id) : null;
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0 });
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [page]);

  useEffect(() => {
    document.title = page ? `${PAGES[page].title} | Cozy Retreat Ooty` : HOME_TITLE;
  }, [page]);

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-body antialiased overflow-x-clip">
      <SiteHeader />
      <main>
        {page ? (
          <React.Fragment key={page}>{PAGES[page].render()}</React.Fragment>
        ) : (
          <>
            <HomeHero />
            <Accommodation />
            <PlaceToBe />
            <InstagramFeed />
          </>
        )}
      </main>
      <SiteFooter />
      <ChatAssistant />
    </div>
  );
}
