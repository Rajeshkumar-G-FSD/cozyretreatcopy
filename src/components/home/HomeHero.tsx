import React from 'react';
import { img } from './theme';
import { Reveal } from './Reveal';

export const HomeHero: React.FC = () => (
  <section id="home" className="relative min-h-[100svh] flex flex-col overflow-hidden">
    <img
      src={img('mountainviwe')}
      alt="Mountain view from the Cozy Retreat terrace in Ooty"
      className="absolute inset-0 w-full h-full object-cover"
    />
    {/* soft light wash so the dark headline reads clearly */}
    <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/45 to-white/0" />

    <div className="relative flex-1 flex flex-col justify-center max-w-[1224px] w-full mx-auto px-4 pt-[140px] pb-16">
      <Reveal>
        <h1 className="font-display text-[#1A1A1A] text-[48px] md:text-[112px] leading-[1.3] md:leading-[1.2]">
          visit ooty
        </h1>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="font-body font-medium text-[#1A1A1A] text-[16px] md:text-[18px] leading-[1.8] max-w-[520px] mt-4">
          Crave fresh mountain air, misty mornings and quiet evenings by the fire? Come stay with us in Ooty. We make
          sure your time at Cozy Retreat is an experience you'll never forget.
        </p>
      </Reveal>
    </div>

    <div className="relative max-w-[1224px] w-full mx-auto px-4 pb-10">
      <Reveal delay={0.3}>
        <h2 className="font-display text-[#1A1A1A] text-[32px] md:text-[48px] leading-[1.2] text-center">IT’S TIME TO</h2>
      </Reveal>
    </div>
  </section>
);
