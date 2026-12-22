import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, NAV_LINKS } from './theme';
import { PillButton } from './PillButton';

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

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="font-body text-[16px] text-white hover:opacity-80 transition-opacity">
              {l.label}
            </a>
          ))}
          <PillButton href={CONTACT.phoneHref} variant="solid" className="!tracking-normal !px-6 !py-2">
            {CONTACT.phoneDisplay}
          </PillButton>
        </nav>

        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden px-6 pb-8 pt-2 flex flex-col items-center gap-5">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-body text-lg text-white">
              {l.label}
            </a>
          ))}
          <PillButton href={CONTACT.phoneHref} variant="solid" className="!tracking-normal !py-2">
            {CONTACT.phoneDisplay}
          </PillButton>
        </nav>
      )}
    </header>
  );
};
