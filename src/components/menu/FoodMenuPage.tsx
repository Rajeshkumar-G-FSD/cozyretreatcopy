import React, { useEffect, useRef, useState } from 'react';
import { Phone, Leaf, ShoppingBag, Sunrise, Moon, Download, Ban, Flame } from 'lucide-react';
import BounceCards from './BounceCards';
import { Reveal } from '../home/Reveal';
import { WhatsAppIcon } from '../home/WhatsAppIcon';
import { openAssistant } from '../assistant/ChatAssistant';
import {
  BREAKFAST,
  BREAKFAST_STACK,
  DINNER,
  DINNER_STACK,
  FULL_MENU_IMAGE,
  HERO_STACK,
  MENU_NOTES,
  MENU_PHONES,
  dietOf,
  type Diet,
  type MenuCategory,
} from './menuData';
import { PHOTO_CREDITS } from './photoCredits';

type Meal = 'breakfast' | 'dinner';

/** Measures the available width so the bounce stack scales down on phones. */
function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(600);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

const ResponsiveBounce: React.FC<{ images: { src: string; alt: string }[]; max?: number }> = ({ images, max = 560 }) => {
  const [ref, width] = useWidth<HTMLDivElement>();
  const w = Math.min(width, max);
  const card = Math.round(w * 0.38);
  return (
    <div ref={ref} className="w-full flex justify-center">
      <BounceCards
        images={images}
        containerWidth={w}
        containerHeight={Math.round(card * 1.6)}
        cardSize={card}
        spread={Math.round(card * 0.42)}
        rotation={10}
        pushDistance={Math.round(card * 0.6)}
        hoverScale={1.08}
        bounciness={0.6}
        animationDelay={0.3}
        animationStagger={0.08}
        borderWidth={5}
        borderColor="#ffffff"
        radius={Math.round(card * 0.12)}
        shadow
        enableHover
      />
    </div>
  );
};

const DIET_STYLE: Record<Diet, { label: string; color: string } | null> = {
  veg: { label: 'Veg', color: '#2E7D32' },
  egg: { label: 'Egg', color: '#E09B1B' },
  nonveg: { label: 'Non-Veg', color: '#B3261E' },
  mixed: null,
};

const DietBadge: React.FC<{ diet: Diet }> = ({ diet }) => {
  const d = DIET_STYLE[diet];
  if (!d) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-[0.18em]" style={{ color: d.color }}>
      <span className="inline-flex items-center justify-center w-3.5 h-3.5 border-[1.5px]" style={{ borderColor: d.color }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: d.color }} />
      </span>
      {d.label}
    </span>
  );
};

/** One photo card per dish. */
const PhotoGridCategory: React.FC<{ category: MenuCategory }> = ({ category }) => (
  <div className="mb-16">
    <div className="flex items-end justify-between gap-4 border-b border-[#DBE2DD] pb-3 mb-8">
      <h3 className="font-display text-[26px] md:text-[34px] text-[#1A1A1A] leading-tight">{category.title}</h3>
      <DietBadge diet={category.diet} />
    </div>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {category.items.map((item, i) => (
        <Reveal key={item.name} delay={(i % 4) * 0.06}>
          <figure className="group bg-white rounded-2xl overflow-hidden shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)] border border-[#DBE2DD]">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={item.image ?? category.image}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <figcaption className="px-4 py-3 font-body text-[14px] md:text-[15px] font-medium text-[#2F3A29]">
              {category.diet === 'mixed' && (
                <span className="block mb-1">
                  <DietBadge diet={dietOf(item.name, 'mixed')} />
                </span>
              )}
              {item.name}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  </div>
);

export const FoodMenuPage: React.FC = () => {
  const [meal, setMeal] = useState<Meal>('breakfast');
  const listTop = useRef<HTMLDivElement>(null);

  const choose = (m: Meal) => {
    setMeal(m);
    listTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const categories = meal === 'breakfast' ? BREAKFAST : DINNER;

  return (
    <>
      {/* -------- Hero -------- */}
      <section className="relative bg-[#2F3A29] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: `url(${FULL_MENU_IMAGE})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2F3A29]/70 via-[#2F3A29]/85 to-[#2F3A29]" aria-hidden />

        <div className="relative max-w-[1224px] mx-auto px-4 pt-[130px] pb-16 md:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-center lg:text-left">
            <Reveal>
              <p className="font-body text-[13px] uppercase tracking-[0.3em] text-[#DBE2DD]">Cozy Retreat Kitchen</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="font-display text-[52px] md:text-[96px] leading-[1.05] mt-3">food menu</h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="font-body font-medium text-[16px] md:text-[18px] leading-[1.8] text-white/90 mt-5 max-w-[480px] mx-auto lg:mx-0">
                Good food, great mood. Authentic South Indian flavours, freshly made for you: soft idlis and crisp
                dosais in the morning, biriyani, parotta and Chettinad curries at night.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-3 mt-8 justify-center lg:justify-start">
                <button
                  onClick={() => choose('breakfast')}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#2F3A29] font-body text-[14px] font-medium uppercase tracking-[0.18em] px-7 py-3 hover:bg-[#DBE2DD] transition-colors"
                >
                  <Sunrise className="w-4 h-4" /> Breakfast
                </button>
                <button
                  onClick={() => choose('dinner')}
                  className="inline-flex items-center gap-2 rounded-full border-[3px] border-white text-white font-body text-[14px] font-medium uppercase tracking-[0.18em] px-7 py-[9px] hover:bg-white/10 transition-colors"
                >
                  <Moon className="w-4 h-4" /> Dinner
                </button>
                <button
                  onClick={() => openAssistant('food')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-body text-[14px] font-medium uppercase tracking-[0.18em] px-7 py-3 hover:bg-[#1ebe5a] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Order on WhatsApp
                </button>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-8 justify-center lg:justify-start font-body text-[15px] text-white/90">
                <Phone className="w-4 h-4" />
                {MENU_PHONES.map((p, i) => (
                  <React.Fragment key={p}>
                    {i > 0 && <span className="text-white/40">|</span>}
                    <a href={`tel:+91${p.replace(/\s/g, '')}`} className="hover:underline">
                      {p}
                    </a>
                  </React.Fragment>
                ))}
              </div>
            </Reveal>
          </div>

          <ResponsiveBounce images={HERO_STACK} />
        </div>
      </section>

      {/* -------- Breakfast / Dinner switch -------- */}
      <div ref={listTop} className="scroll-mt-[72px]" />
      <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-sm border-b border-[#DBE2DD]">
        <div className="max-w-[1224px] mx-auto px-4 py-3 flex justify-center gap-3">
          {(['breakfast', 'dinner'] as Meal[]).map((m) => {
            const active = meal === m;
            const Icon = m === 'breakfast' ? Sunrise : Moon;
            return (
              <button
                key={m}
                onClick={() => choose(m)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border-[3px] font-body text-[13px] md:text-[14px] font-medium uppercase tracking-[0.2em] px-6 md:px-10 py-2 transition-colors ${
                  active
                    ? 'bg-[#485342] border-[#485342] text-white'
                    : 'border-[#485342] text-[#485342] hover:bg-[#AEB5B0] hover:text-[#2F3A29]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* -------- Items -------- */}
      <section className="bg-[#F7F8F6] py-16 md:py-20">
        <div className="max-w-[1224px] mx-auto px-4">
          <div key={meal} className="text-center mb-14">
            <h2 className="font-display text-[34px] md:text-[48px] text-[#1A1A1A] leading-[1.2]">
              {meal === 'breakfast' ? 'BREAKFAST' : 'DINNER'}
            </h2>
            <p className="font-body text-[15px] text-[#6B7665] mt-2">
              {meal === 'breakfast'
                ? 'Classic South Indian tiffin, served hot with sambar and chutneys.'
                : 'Soups, starters, curries, biriyani, parotta and more from our dinner kitchen.'}
            </p>
            <ResponsiveBounce images={meal === 'breakfast' ? BREAKFAST_STACK : DINNER_STACK} max={520} />
          </div>

          {categories.map((c) => (
            <PhotoGridCategory key={c.id} category={c} />
          ))}

          {/* Notes */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MENU_NOTES.map((note, i) => {
              const Icon = [Leaf, ShoppingBag, Ban, Flame][i] ?? Leaf;
              return (
                <div key={note} className="flex items-center gap-3 rounded-2xl bg-white border border-[#DBE2DD] px-5 py-4 font-body text-[14px] text-[#2F3A29]">
                  <Icon className="w-5 h-5 text-[#485342] shrink-0" /> {note}
                </div>
              );
            })}
            <a
              href={FULL_MENU_IMAGE}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-[#485342] text-white px-5 py-4 font-body text-[14px] hover:bg-[#2F3A29] transition-colors"
            >
              <Download className="w-5 h-5 shrink-0" /> View the full printed menu
            </a>
          </div>

          <details className="mt-10 font-body text-[12px] text-[#6B7665]">
              <summary className="cursor-pointer select-none">Photo credits</summary>
              <ul className="mt-3 space-y-1">
                {PHOTO_CREDITS.map((c) => (
                  <li key={c.image}>
                    {c.image.replace(/-/g, ' ')}: {c.author}, {c.license},{' '}
                    <a href={c.source} target="_blank" rel="noreferrer" className="underline">
                      Wikimedia Commons
                    </a>
                  </li>
                ))}
              </ul>
          </details>
        </div>
      </section>
    </>
  );
};
