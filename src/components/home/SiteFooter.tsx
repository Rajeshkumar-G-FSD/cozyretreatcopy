import React from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { CONTACT, PHONES, whatsappLink } from './theme';
import { WhatsAppIcon } from './WhatsAppIcon';
import { PROPERTIES } from '../stays/properties';

const LINKS = [
  { label: 'Retreat Inn', href: '#retreat-inn' },
  { label: 'Retreat', href: '#retreat' },
  { label: 'Food Menu', href: '#menu' },
  { label: 'Travels', href: '#travels' },
  { label: 'Trekking', href: '#trekking' },
  { label: 'Manpower', href: '#manpower' },
];

export const SiteFooter: React.FC = () => (
  <footer id="contact" className="bg-[#485342] text-white scroll-mt-20">
    <div className="max-w-[1224px] mx-auto px-4 py-20 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-center text-center md:text-left">
      <div className="md:col-span-4 space-y-2">
        <a href={`mailto:${CONTACT.email}`} className="block font-body text-[14px] leading-[1.8] hover:opacity-80">
          {CONTACT.email}
        </a>
        {PHONES.map((p) =>
          p.primary ? (
            <a
              key={p.href}
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center md:justify-start gap-2 font-body text-[14px] leading-[1.8] hover:opacity-80"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> {p.display} (primary, WhatsApp)
            </a>
          ) : (
            <a key={p.href} href={p.href} className="block font-body text-[14px] leading-[1.8] hover:opacity-80">
              {p.display}
            </a>
          ),
        )}
        {PROPERTIES.map((p) => (
          <a
            key={p.slug}
            href={p.mapLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-start justify-center md:justify-start gap-2 font-body text-[14px] leading-[1.8] hover:opacity-80"
          >
            <MapPin className="w-4 h-4 mt-1 shrink-0" />
            <span>
              <strong className="font-medium">{p.name}:</strong> {p.address}
            </span>
          </a>
        ))}
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="inline-flex mt-2 hover:opacity-80"
        >
          <Instagram className="w-6 h-6" />
        </a>
      </div>

      <div className="md:col-span-4 flex flex-col items-center gap-4">
        <img src="/images/cozy_retreat_logo.png" alt="Cozy Retreat logo" className="h-20 w-20 rounded-full bg-white object-cover" />
        <span className="font-display text-3xl">Cozy Retreat</span>
        <p className="font-body font-medium text-[16px] md:text-[18px] leading-[1.8] text-center max-w-[360px]">
          Discover the magic of Ooty with Cozy Retreat, where every stay feels like home.
        </p>
      </div>

      <nav className="md:col-span-4 flex flex-col items-center md:items-end gap-3">
        {LINKS.map((l) => (
          <a key={l.label} href={l.href} className="font-body text-[16px] leading-[1.8] hover:opacity-80">
            {l.label}
          </a>
        ))}
      </nav>
    </div>
    <div className="border-t border-white/15 py-5 text-center font-body text-[12px] text-white/70">
      © {new Date().getFullYear()} Cozy Retreat, Ooty. All rights reserved.
    </div>
  </footer>
);
