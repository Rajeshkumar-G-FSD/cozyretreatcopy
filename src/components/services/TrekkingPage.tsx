import React from 'react';
import { Backpack, Flame, Mountain, Sun } from 'lucide-react';
import { Reveal } from '../home/Reveal';
import { CAMPFIRE } from '../home/theme';
import { EnquiryForm, type Field } from './EnquiryForm';
import { AssistantButton, HeroButton, PageHero } from './PageHero';

const TREKS = [
  { name: 'Ketti Valley walk', level: 'Easy', time: '2–3 hrs', note: 'Tea estates, villages and valley views, starting near Retreat Inn.' },
  { name: 'Doddabetta ridge', level: 'Moderate', time: 'Half day', note: 'Up towards the highest point of the Nilgiris.' },
  { name: 'Avalanche & Upper Bhavani', level: 'Moderate', time: 'Full day', note: 'Shola forest and lakes on the forest department eco-tour route.' },
  { name: 'Pykara forest trails', level: 'Easy–Moderate', time: 'Half day', note: 'Pine and shola forest near Pykara lake and falls.' },
  { name: 'Coonoor: Lamb’s Rock & Dolphin’s Nose', level: 'Easy', time: 'Half day', note: 'Tea-garden trails to cliff viewpoints.' },
  { name: 'Kotagiri: Catherine Falls & Kodanad', level: 'Moderate', time: 'Full day', note: 'Waterfall walk and a famous valley viewpoint.' },
];

const BASICS = [
  { icon: Backpack, title: 'What to bring', text: 'Good walking shoes, a rain jacket, warm layer, water bottle, snacks and a photo ID.' },
  { icon: Sun, title: 'Best time', text: 'October to May. In the monsoon (June–September) some trails close for safety.' },
  { icon: Mountain, title: 'Who can join', text: 'Families, friends and office groups. Tell us your fitness level and we pick a suitable trail.' },
];

const FIELDS: Field[] = [
  { name: 'name', label: 'Name', required: true },
  { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', required: true, placeholder: '10-digit mobile' },
  { name: 'date', label: 'Trek date', type: 'date', required: true },
  { name: 'people', label: 'Group size', type: 'number', min: 1, required: true },
  { name: 'trek', label: 'Preferred trek', type: 'select', options: [...TREKS.map((t) => t.name), 'Not sure, please suggest'] },
  { name: 'level', label: 'Fitness level', type: 'select', options: ['Beginner', 'Regular walker', 'Experienced trekker'] },
  { name: 'campfire', label: `Campfire (${CAMPFIRE.price})`, type: 'select', options: ['Yes', 'Yes, happy to share with another group', 'No'] },
  { name: 'stay', label: 'Staying with us?', type: 'select', options: ['Retreat Inn (Ketti)', 'Retreat (Ooty town)', 'Not yet booked'] },
  { name: 'notes', label: 'Anything else', type: 'textarea' },
];

export const TrekkingPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Guided walks in the Nilgiris"
      title="Trekking"
      text="Walk through tea estates, shola forests and misty ridges with a local guide, then come back to a warm campfire."
      image="/retreatinn/retreat-inn-ketti-ooty-misty-terrace.jpg"
      imageAlt="Mist over the hills at Ketti, Ooty"
    >
      <HeroButton>Book a trek</HeroButton>
      <AssistantButton topic="trekking" />
    </PageHero>

    <section className="py-16 md:py-24 max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[32px] md:text-[48px] text-center">Popular treks</h2>
        <p className="text-center text-[#6B7665] mt-3 max-w-[640px] mx-auto">
          Several trails pass through reserve forest and need Forest Department permission. We check what is open on
          your date and arrange a local guide.
        </p>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        {TREKS.map((t, i) => (
          <Reveal key={t.name} delay={(i % 3) * 0.1}>
            <div className="h-full rounded-3xl bg-[#DBE2DD]/60 p-7">
              <div className="flex gap-2 text-xs uppercase tracking-[0.15em] text-[#485342]">
                <span className="rounded-full bg-white px-3 py-1">{t.level}</span>
                <span className="rounded-full bg-white px-3 py-1">{t.time}</span>
              </div>
              <h3 className="font-display text-2xl mt-4">{t.name}</h3>
              <p className="text-[15px] text-[#444] mt-2">{t.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    <section className="bg-[#485342] text-white py-16 md:py-24">
      <div className="max-w-[1224px] mx-auto px-4 grid md:grid-cols-4 gap-5">
        {BASICS.map((b, i) => (
          <Reveal key={b.title} delay={i * 0.1}>
            <div className="h-full rounded-3xl border border-white/20 p-7">
              <b.icon className="w-8 h-8" />
              <h3 className="font-display text-2xl mt-4">{b.title}</h3>
              <p className="text-sm text-white/80 mt-2 leading-[1.7]">{b.text}</p>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.3}>
          <div className="h-full rounded-3xl bg-[#C2571A] p-7">
            <Flame className="w-8 h-8" />
            <h3 className="font-display text-2xl mt-4">Campfire {CAMPFIRE.price}</h3>
            <p className="text-sm text-white/90 mt-2 leading-[1.7]">{CAMPFIRE.note}</p>
          </div>
        </Reveal>
      </div>
    </section>

    <section id="enquiry" className="bg-[#DBE2DD]/60 py-16 md:py-24 scroll-mt-20">
      <div className="max-w-[880px] mx-auto px-4">
        <EnquiryForm title="Book a trek" subject="Trekking enquiry (Cozy Retreat website)" fields={FIELDS} />
      </div>
    </section>
  </>
);
