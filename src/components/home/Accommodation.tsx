import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';
import { PROPERTIES } from '../stays/properties';

// Home page: one large card per property; each opens that property's page.
export const Accommodation: React.FC = () => (
  <section id="accommodation" className="bg-white py-20 md:py-16 scroll-mt-20">
    <div className="max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[#1A1A1A] text-[24px] md:text-[48px] leading-[1.3] md:leading-[1.2] text-center">
          CHOOSE YOUR STAY
        </h2>
        <p className="text-center text-[#6B7665] mt-3">Two homes in Ooty: one in the Ketti valley, one in town.</p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-10 md:mt-14">
        {PROPERTIES.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.15}>
            <a
              href={`#${p.slug}`}
              className="group relative block overflow-hidden rounded-[28px] aspect-[4/5] md:aspect-[4/5] lg:aspect-[5/6]"
              aria-label={`See ${p.name}, ${p.area}`}
            >
              <img
                src={p.cover.src}
                alt={p.cover.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-white">
                <p className="flex items-center gap-2 uppercase tracking-[0.25em] text-xs md:text-sm">
                  <MapPin className="w-4 h-4" /> {p.area}
                </p>
                <h3 className="font-display text-[44px] md:text-[64px] leading-none mt-3">{p.name}</h3>
                <p className="mt-3 text-white/85 max-w-[420px]">{p.tagline}</p>
                <span className="inline-flex items-center gap-2 mt-6 rounded-full border-2 border-white px-6 py-2.5 text-sm uppercase tracking-[0.2em] transition-colors group-hover:bg-white group-hover:text-[#2F3A29]">
                  View stay <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
