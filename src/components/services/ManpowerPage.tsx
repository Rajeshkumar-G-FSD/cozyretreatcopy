import React from 'react';
import { CalendarCheck, ClipboardList, Factory, HardHat, Users } from 'lucide-react';
import { Reveal } from '../home/Reveal';
import { EnquiryForm, type Field } from './EnquiryForm';
import { AssistantButton, HeroButton, PageHero } from './PageHero';

const ROLES = [
  'Helpers & general labour',
  'Loading & unloading',
  'Packing & material handling',
  'Housekeeping & cleaning',
  'Construction & maintenance',
  'Kitchen & canteen staff',
  'Drivers',
  'Estate & plantation workers',
];

const STEPS = [
  { icon: ClipboardList, title: 'Share your need', text: 'How many people, what work, where and from when.' },
  { icon: Users, title: 'We confirm', text: 'We confirm availability and terms with you on WhatsApp or by call.' },
  { icon: CalendarCheck, title: 'Team arrives', text: 'The team reports at your site on the agreed date.' },
];

const FIELDS: Field[] = [
  { name: 'company', label: 'Company / organisation', required: true },
  { name: 'name', label: 'Contact person', required: true },
  { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', required: true, placeholder: '10-digit mobile' },
  { name: 'people', label: 'Number of people needed', type: 'number', min: 1, required: true },
  { name: 'purpose', label: 'Type of work / purpose', type: 'select', required: true, options: [...ROLES, 'Other'] },
  { name: 'date', label: 'Start date', type: 'date', required: true },
  { name: 'duration', label: 'Duration', type: 'select', options: ['1 day', 'Up to 1 week', 'Up to 1 month', '1–6 months', 'Long term'] },
  { name: 'location', label: 'Work location', placeholder: 'e.g. Aruvankadu, Coonoor, Ooty' },
  { name: 'details', label: 'Work details', type: 'textarea', placeholder: 'Shift timings, skills needed, etc.' },
];

export const ManpowerPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Workforce supply in the Nilgiris"
      title="Manpower"
      text="We supply reliable workers to factories, industrial units, estates and businesses in and around Ooty, Coonoor and Aruvankadu: for a day, a season or the long term."
    >
      <HeroButton>Request workers</HeroButton>
      <AssistantButton topic="manpower" />
    </PageHero>

    <section className="py-16 md:py-24 max-w-[1224px] mx-auto px-4 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
      <Reveal>
        <Factory className="w-10 h-10 text-[#485342]" />
        <h2 className="font-display text-[32px] md:text-[48px] leading-tight mt-4">People for factories and industry</h2>
        <p className="mt-5 text-[16px] leading-[1.9] text-[#333]">
          Running a factory or a large site means the work can't wait for staff. Tell us how many people you need and
          for what, and we arrange a team from our local network, whether for a regular shift or a short rush of work.
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <h3 className="flex items-center gap-2 font-medium text-lg">
          <HardHat className="w-5 h-5 text-[#485342]" /> Roles we can fill
        </h3>
        <ul className="grid sm:grid-cols-2 gap-3 mt-4">
          {ROLES.map((r) => (
            <li key={r} className="rounded-2xl bg-[#DBE2DD]/60 px-4 py-3 text-[15px]">
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>

    <section className="bg-[#485342] text-white py-16 md:py-24">
      <div className="max-w-[1224px] mx-auto px-4">
        <Reveal>
          <h2 className="font-display text-[32px] md:text-[48px] text-center">How it works</h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="h-full rounded-3xl border border-white/20 p-7">
                <p className="text-sm text-white/60">Step {i + 1}</p>
                <s.icon className="w-8 h-8 mt-3" />
                <h3 className="font-display text-2xl mt-4">{s.title}</h3>
                <p className="text-sm text-white/80 mt-2">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section id="enquiry" className="bg-[#DBE2DD]/60 py-16 md:py-24 scroll-mt-20">
      <div className="max-w-[880px] mx-auto px-4">
        <EnquiryForm title="Request workers" subject="Manpower enquiry (Cozy Retreat website)" fields={FIELDS} />
      </div>
    </section>
  </>
);
