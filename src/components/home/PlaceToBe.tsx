import React from 'react';
import { img } from './theme';
import { Reveal } from './Reveal';
import { PillButton } from './PillButton';

export const PlaceToBe: React.FC = () => (
  <section id="place-to-be" className="bg-white scroll-mt-20">
    <div className="max-w-[1224px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch py-20 lg:py-0 px-4 lg:px-0">
      <div className="lg:col-span-7 grid grid-cols-2 gap-0">
        <img
          src={img('nature_view')}
          alt="Green hills around Cozy Retreat"
          loading="lazy"
          className="w-full h-[417px] lg:h-[768px] object-cover"
        />
        <img
          src={img('sunsetview')}
          alt="Sunset over the Nilgiris"
          loading="lazy"
          className="w-full h-[417px] lg:h-[768px] object-cover"
        />
      </div>

      <div className="lg:col-span-5 flex flex-col justify-center text-center items-center lg:px-14 pt-12 lg:pt-0">
        <Reveal>
          <h3 className="font-display text-[#1A1A1A] text-[28px] md:text-[40px] leading-[1.2]">A PLACE TO BE</h3>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="font-body text-[#1A1A1A] text-[14px] leading-[1.8] mt-6 max-w-[420px]">
            Tucked away near Selas Road in Ketti, Cozy Retreat looks out over tea-covered slopes and rolling Nilgiri
            hills. Wake up to birdsong, sip your chai on the terrace, then head out to Ooty Lake, the Botanical
            Gardens, Doddabetta Peak or the Ketti Valley viewpoint, all a short drive away. In the evening, come back
            to a warm bonfire and a home-cooked meal.
          </p>
        </Reveal>
        <Reveal delay={0.24} className="mt-10">
          <PillButton href="#contact">Learn more</PillButton>
        </Reveal>
      </div>
    </div>
  </section>
);
