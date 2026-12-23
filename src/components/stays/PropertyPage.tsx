import React from 'react';
import { motion } from 'motion/react';
import { Flame, MapPin, Navigation, Phone } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '../gallery/ScrollStack';
import { Reveal } from '../home/Reveal';
import { WhatsAppIcon } from '../home/WhatsAppIcon';
import { CAMPFIRE, PHONES } from '../home/theme';
import { openAssistant } from '../assistant/ChatAssistant';
import type { PhotoGroup, Property } from './properties';

const GalleryStack: React.FC<{ group: PhotoGroup }> = ({ group }) => (
  <section className="pt-16 md:pt-24">
    <Reveal>
      <h2 className="font-display text-center text-[28px] md:text-[44px] leading-tight text-[#1A1A1A]">{group.title}</h2>
      <p className="text-center text-[#6B7665] text-sm mt-2">{group.photos.length} photos · scroll to flip through</p>
    </Reveal>
    <div className="max-w-[1180px] mx-auto mt-8">
      {/* Window scroll so the page scrolls normally; cards pin just below the fixed header. */}
      <ScrollStack
        useWindowScroll
        smoothScroll={false}
        stackPosition={96}
        itemDistance={80}
        itemStackDistance={10}
        itemScale={0.03}
        baseScale={0.85}
        dimAmount={0.25}
        holdDistance={120}
      >
        {group.photos.map((p) => (
          <ScrollStackItem key={p.src} itemClassName="h-[52vh]! md:h-[72vh]! p-0! overflow-hidden">
            <img src={p.src} alt={p.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-6 md:px-10 pt-16 pb-5">
              <p className="font-display text-white text-xl md:text-3xl">{p.caption}</p>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </div>
  </section>
);

export const PropertyPage: React.FC<{ property: Property }> = ({ property }) => {
  const total = property.groups.reduce((n, g) => n + g.photos.length, 0);

  return (
    <article>
      {/* Hero */}
      <section className="relative min-h-[92svh] flex items-end overflow-hidden">
        <motion.img
          src={property.cover.src}
          alt={property.cover.alt}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
        <div className="relative w-full max-w-[1224px] mx-auto px-4 pb-16 md:pb-24 text-white">
          <motion.p
            className="uppercase tracking-[0.3em] text-sm md:text-base"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {property.area}
          </motion.p>
          <motion.h1
            className="font-display text-[56px] md:text-[110px] leading-none mt-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9 }}
          >
            {property.name}
          </motion.h1>
          <motion.p
            className="max-w-[640px] mt-4 text-base md:text-lg text-white/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
          >
            {property.tagline}
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <button
              type="button"
              onClick={() => openAssistant(property.slug)}
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] hover:bg-[#1ebe5a]"
            >
              <WhatsAppIcon /> Book on WhatsApp
            </button>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center rounded-full border-2 border-white px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] hover:bg-white hover:text-[#2F3A29]"
            >
              View {total} photos
            </a>
          </motion.div>
        </div>
      </section>

      {/* Intro + highlights */}
      <section className="bg-[#DBE2DD]/50 py-16 md:py-24">
        <div className="max-w-[1224px] mx-auto px-4 grid md:grid-cols-2 gap-10 md:gap-16">
          <Reveal>
            <h2 className="font-display text-[32px] md:text-[48px] leading-tight">Your stay at {property.name}</h2>
            <p className="mt-5 text-[16px] leading-[1.9] text-[#333]">{property.intro}</p>
            <div className="mt-8 flex items-start gap-3 rounded-2xl bg-white p-5 shadow-sm">
              <Flame className="w-6 h-6 text-[#C2571A] shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Campfire: {CAMPFIRE.price}</p>
                <p className="text-sm text-[#6B7665] mt-1">{CAMPFIRE.note}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="grid gap-3">
              {property.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 border-b border-[#AEB5B0] pb-3 text-[15px]">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[#485342] shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      <div id="gallery" className="scroll-mt-20 px-0 md:px-4">
        {property.groups.map((g) => (
          <GalleryStack key={g.title} group={g} />
        ))}
      </div>

      {/* Location */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1224px] mx-auto px-4 grid md:grid-cols-5 gap-8 items-stretch">
          <Reveal className="md:col-span-2 flex flex-col justify-center">
            <h2 className="font-display text-[32px] md:text-[44px] leading-tight">How to find us</h2>
            <p className="mt-5 flex items-start gap-3 text-[16px] leading-[1.8]">
              <MapPin className="w-5 h-5 mt-1 shrink-0 text-[#485342]" />
              <span>{property.address}</span>
            </p>
            <div className="mt-5 space-y-2">
              {PHONES.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 text-[16px] hover:underline">
                  <Phone className="w-5 h-5 text-[#485342]" />
                  {p.display}
                  {p.primary && <span className="text-xs text-[#6B7665]">(primary)</span>}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={property.mapLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#485342] text-[#485342] px-6 py-2.5 text-sm font-medium uppercase tracking-[0.15em] hover:bg-[#AEB5B0]"
              >
                <Navigation className="w-4 h-4" /> Directions
              </a>
              <button
              type="button"
              onClick={() => openAssistant(property.slug)}
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 text-sm font-medium uppercase tracking-[0.15em] hover:bg-[#1ebe5a]"
            >
                <WhatsAppIcon /> Book on WhatsApp
              </button>
            </div>
          </Reveal>
          <Reveal className="md:col-span-3" delay={0.15}>
            <iframe
              title={`Map showing ${property.name}`}
              src={property.mapEmbed}
              className="w-full h-[360px] md:h-[460px] rounded-3xl border-0 shadow-md"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </article>
  );
};
