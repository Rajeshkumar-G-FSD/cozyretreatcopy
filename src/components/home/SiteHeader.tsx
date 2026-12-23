import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, NAV_LINKS, whatsappLink } from './theme';
import { WhatsAppIcon } from './WhatsAppIcon';

const WaButton: React.FC = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-[15px] font-medium text-white hover:bg-[#1ebe5a] whitespace-nowrap"
  >
    <WhatsAppIcon /> {CONTACT.phoneDisplay}
  </a>
);

export const SiteHeader: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-[#2F3A29]/95 backdrop-blur-sm shadow-sm' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 py-[10px] flex items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Cozy Retreat home">
          <img src="/images/cozy_retreat_logo.png" alt="Cozy Retreat logo" className="h-[53px] w-[53px] rounded-full object-cover bg-white" />
          <span className="font-display text-white text-2xl leading-none hidden sm:block">Cozy Retreat</span>
        </a>

        <nav className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-[15px] text-white hover:opacity-80 transition-opacity whitespace-nowrap">
              {l.label}
            </a>
          ))}
          <WaButton />
        </nav>

        <button
          className="xl:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <nav className="xl:hidden px-6 pb-8 pt-2 flex flex-col items-center gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body text-lg text-white">
              {l.label}
            </a>
          ))}
          <WaButton />
        </nav>
      )}
    </header>
  );
};
