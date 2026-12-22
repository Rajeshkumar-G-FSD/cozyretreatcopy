import React from 'react';
import { img } from './theme';
import { Reveal } from './Reveal';
import { PillButton } from './PillButton';

const PHOTOS = [
  { src: img('couples_bedroom'), alt: 'Couples bedroom' },
  { src: img('family_hall'), alt: 'Family hall' },
  { src: img('villa_teraceview'), alt: 'Villa terrace view' },
];

export const Accommodation: React.FC = () => (
  <section id="accommodation" className="bg-white py-20 md:py-16 scroll-mt-20">
    <div className="max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[#1A1A1A] text-[24px] md:text-[48px] leading-[1.3] md:leading-[1.2] text-center">
          COZY RETREAT'S LUXURY ACCOMMODATION
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-10 md:mt-14">
        {PHOTOS.map((p, i) => (
          <Reveal key={p.src} delay={i * 0.12}>
            <div className="overflow-hidden aspect-[375/420] md:aspect-[768/721] lg:aspect-[3/4]">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <PillButton href="#contact">Explore Rooms</PillButton>
      </div>
    </div>
  </section>
);
