import React from 'react';
import { CONTACT, img } from './theme';
import { Reveal } from './Reveal';
import { PillButton } from './PillButton';

const PHOTOS = [img('balconyview'), img('family_diningarea'), img('glass_view')];

export const InstagramFeed: React.FC = () => (
  <section id="instagram" className="bg-white py-20 md:py-16 scroll-mt-20">
    <div className="max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[#1A1A1A] text-[32px] md:text-[48px] leading-[1.2] text-center">
          FOLLOW US ON INSTAGRAM
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-10 md:mt-14">
        {PHOTOS.map((src, i) => (
          <Reveal key={src} delay={i * 0.12}>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="block overflow-hidden aspect-[375/380] md:aspect-[768/721]">
              <img
                src={src}
                alt="Cozy Retreat on Instagram"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </a>
          </Reveal>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <PillButton href={CONTACT.instagramUrl} external className="!normal-case">
          {CONTACT.instagramHandle}
        </PillButton>
      </div>
    </div>
  </section>
);
