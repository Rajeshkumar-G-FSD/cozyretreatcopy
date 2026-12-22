import React from 'react';
import { SiteHeader } from './components/home/SiteHeader';
import { HomeHero } from './components/home/HomeHero';
import { Accommodation } from './components/home/Accommodation';
import { PlaceToBe } from './components/home/PlaceToBe';
import { InstagramFeed } from './components/home/InstagramFeed';
import { SiteFooter } from './components/home/SiteFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] font-body antialiased overflow-x-hidden">
      <SiteHeader />
      <main>
        <HomeHero />
        <Accommodation />
        <PlaceToBe />
        <InstagramFeed />
      </main>
      <SiteFooter />
    </div>
  );
}
