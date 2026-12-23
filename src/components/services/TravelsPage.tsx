import React from 'react';
import { Bus, Car, MapPin, Users } from 'lucide-react';
import { Reveal } from '../home/Reveal';
import { EnquiryForm, type Field } from './EnquiryForm';
import { AssistantButton, HeroButton, PageHero } from './PageHero';

const PICKUP = [
  { region: 'Bangalore', detail: 'Pickup from your home, hotel, railway station or airport' },
  { region: 'Karnataka', detail: 'Mysuru and other cities across Karnataka' },
  { region: 'Andhra Pradesh', detail: 'Pickup from cities across Andhra Pradesh' },
];

const PLACES = [
  { name: 'Ooty Lake & Boat House', note: 'Boating on the town lake' },
  { name: 'Government Botanical Garden', note: '55 acres of terraced gardens' },
  { name: 'Government Rose Garden', note: 'Thousands of rose varieties' },
  { name: 'Doddabetta Peak', note: 'Highest point of the Nilgiris' },
  { name: 'Tea Factory & Museum', note: 'See tea being made, taste it fresh' },
  { name: 'Pykara Lake & Falls', note: 'Boating and waterfalls' },
  { name: 'Pine Forest', note: 'Tall pines on the Pykara road' },
  { name: 'Shooting Spot (9th Mile)', note: 'Rolling meadows used in films' },
  { name: 'Avalanche Lake', note: 'Quiet lake in protected forest' },
  { name: 'Emerald Lake', note: 'Scenic reservoir near Avalanche' },
  { name: 'Nilgiri Mountain Railway', note: 'The UNESCO-listed toy train' },
  { name: 'Ketti Valley View', note: 'One of the largest valleys in the region' },
  { name: 'Coonoor: Sim’s Park', note: 'Botanical park in Coonoor' },
  { name: 'Coonoor: Dolphin’s Nose & Lamb’s Rock', note: 'Viewpoints over the plains' },
  { name: 'Kotagiri: Catherine Falls & Kodanad View Point', note: 'Waterfall and valley views' },
  { name: 'Mudumalai National Park', note: 'Wildlife safari (forest department)' },
];

const VEHICLES = [
  { icon: Car, type: 'Sedan', seats: '5-seater (4 guests + driver)', note: 'Couples and small families' },
  { icon: Car, type: 'SUV / MUV', seats: '7-seater (6 guests + driver)', note: 'Families, hill-road comfort' },
  { icon: Users, type: 'Force Urbania', seats: '10, 13 and 17 seats', note: 'Premium van for groups' },
  { icon: Users, type: 'Tempo Traveller', seats: '12, 14, 17 and 20 seats', note: 'Group trips and pilgrimages' },
  { icon: Bus, type: 'Mini Bus', seats: '21, 25 and 30 seats', note: 'Larger families and offices' },
  { icon: Bus, type: 'Coach / Bus', seats: '35, 40, 45 and 49 seats', note: 'Schools, colleges and companies' },
];

const VEHICLE_OPTIONS = [
  'Sedan (5-seater)',
  'SUV / MUV (7-seater)',
  'Force Urbania (10 seats)',
  'Force Urbania (13 seats)',
  'Force Urbania (17 seats)',
  'Tempo Traveller (12 seats)',
  'Tempo Traveller (14 seats)',
  'Tempo Traveller (17 seats)',
  'Tempo Traveller (20 seats)',
  'Mini Bus (21 seats)',
  'Mini Bus (25 seats)',
  'Mini Bus (30 seats)',
  'Bus (35 seats)',
  'Bus (40 seats)',
  'Bus (45 seats)',
  'Bus (49 seats)',
  'Not sure, please suggest',
];

const FIELDS: Field[] = [
  { name: 'name', label: 'Name', required: true },
  { name: 'whatsapp', label: 'WhatsApp number', type: 'tel', required: true, placeholder: '10-digit mobile' },
  { name: 'date', label: 'Travel date', type: 'date', required: true },
  { name: 'return', label: 'Return date', type: 'date' },
  {
    name: 'pickup',
    label: 'Pickup from',
    type: 'select',
    required: true,
    options: ['Bangalore', 'Mysuru', 'Other city in Karnataka', 'Andhra Pradesh', 'Within Ooty (sightseeing only)', 'Other'],
  },
  { name: 'pickupPlace', label: 'Pickup address / city', placeholder: 'e.g. Majestic, Bangalore' },
  { name: 'people', label: 'Number of travellers', type: 'number', min: 1, required: true },
  { name: 'vehicle', label: 'Vehicle', type: 'select', options: VEHICLE_OPTIONS },
  { name: 'ac', label: 'AC / Non-AC', type: 'select', options: ['AC', 'Non-AC', 'Either'] },
  { name: 'places', label: 'Places you want to see', type: 'textarea', placeholder: 'e.g. Doddabetta, Botanical Garden, Pykara' },
];

export const TravelsPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Pickup & sightseeing"
      title="Travels"
      text="We work with trusted travel partners to bring you to Ooty and show you around. Pickup from Bangalore, Karnataka and Andhra Pradesh, in anything from a sedan to a 49-seat bus."
      image="/retreatinn/retreat-inn-ketti-ooty-waterfall-valley-view.jpg"
      imageAlt="Valley and waterfall near Ooty"
    >
      <HeroButton>Plan my trip</HeroButton>
      <AssistantButton topic="travels" />
    </PageHero>

    {/* Pickup */}
    <section className="py-16 md:py-24 max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[32px] md:text-[48px] text-center">Pickup points</h2>
        <p className="text-center text-[#6B7665] mt-3 max-w-[620px] mx-auto">
          Our driver meets you at your door, station or airport and brings you up the ghat road to your stay.
        </p>
      </Reveal>
      <div className="grid md:grid-cols-3 gap-5 mt-10">
        {PICKUP.map((p, i) => (
          <Reveal key={p.region} delay={i * 0.1}>
            <div className="h-full rounded-3xl bg-[#DBE2DD]/60 p-7">
              <MapPin className="w-7 h-7 text-[#485342]" />
              <h3 className="font-display text-2xl mt-4">{p.region}</h3>
              <p className="text-[15px] text-[#444] mt-2">{p.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Vehicles */}
    <section className="bg-[#485342] text-white py-16 md:py-24">
      <div className="max-w-[1224px] mx-auto px-4">
        <Reveal>
          <h2 className="font-display text-[32px] md:text-[48px] text-center">Vehicles for every group</h2>
          <p className="text-center text-white/75 mt-3">AC and non-AC options. Availability is confirmed when you enquire.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {VEHICLES.map((v, i) => (
            <Reveal key={v.type} delay={(i % 3) * 0.1}>
              <div className="h-full rounded-3xl border border-white/20 p-7 hover:bg-white/5 transition-colors">
                <v.icon className="w-8 h-8" />
                <h3 className="font-display text-2xl mt-4">{v.type}</h3>
                <p className="mt-1 font-medium">{v.seats}</p>
                <p className="text-sm text-white/70 mt-1">{v.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* Sightseeing */}
    <section className="py-16 md:py-24 max-w-[1224px] mx-auto px-4">
      <Reveal>
        <h2 className="font-display text-[32px] md:text-[48px] text-center">Famous places to see in and around Ooty</h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        {PLACES.map((p, i) => (
          <Reveal key={p.name} delay={(i % 4) * 0.08}>
            <div className="h-full rounded-2xl border border-[#AEB5B0] p-5">
              <p className="text-xs text-[#6B7665]">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="font-medium mt-1">{p.name}</h3>
              <p className="text-sm text-[#6B7665] mt-1">{p.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>

    {/* Form */}
    <section id="enquiry" className="bg-[#DBE2DD]/60 py-16 md:py-24 scroll-mt-20">
      <div className="max-w-[880px] mx-auto px-4">
        <EnquiryForm title="Plan your trip" subject="Travel enquiry (Cozy Retreat website)" fields={FIELDS} />
      </div>
    </section>
  </>
);
