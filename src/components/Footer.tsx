import React, { useState } from 'react';
import { Send, Check, Shield, FileText, MapPin } from 'lucide-react';
import { PROPERTY_INFO } from '../data/mockData';

export const Footer: React.FC<{ onOpenConsultation: () => void }> = ({ onOpenConsultation }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-[#e3dcd4] mt-24 relative border-t border-[#dfd9d1]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-10 px-6 py-20 max-w-[1440px] mx-auto relative z-10">
        {/* Brand Info */}
        <div className="sm:col-span-2 md:col-span-2">
          <div className="mb-4">
            <img
              src="/images/cozy_retreat_logo.png"
              alt="Cozy Retreat"
              className="h-16 sm:h-20 w-auto"
            />
          </div>
          <p className="text-sm text-[#504539] mb-6 max-w-sm leading-relaxed">
            Wellness-inspired interior architecture and full-service residential design blending natural beauty, bio-centric function, and soulful craftsmanship.
          </p>

          {/* Newsletter Form */}
          <div className="bg-[#F8F3EA] p-4 rounded-2xl border border-[#dfd9d1] max-w-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#201b16] mb-2">
              Join The Journal Newsletter
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5e6540]">
                <Check className="w-4 h-4" />
                <span>Thank you! Welcome to the Cozy Retreat community.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#f0e9df] border border-[#dfd9d1] rounded-xl px-3 py-2 text-xs text-[#201b16] focus:outline-none focus:border-[#5e6540]"
                />
                <button
                  type="submit"
                  className="bg-[#5e6540] text-[#F8F3EA] px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-[#464d2a] transition-colors shrink-0 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h5 className="font-semibold text-sm uppercase tracking-widest mb-4 text-[#201b16]">Explore</h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="#services" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#projects" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#about" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                About Marisa
              </a>
            </li>
            <li>
              <a href="#process" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                5-Step Process
              </a>
            </li>
            <li>
              <a href="#faq" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Legal Links */}
        <div>
          <h5 className="font-semibold text-sm uppercase tracking-widest mb-4 text-[#201b16]">Legal</h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                onClick={() => setActivePolicy('privacy')}
                className="text-[#504539] hover:text-[#5e6540] transition-colors text-left"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                onClick={() => setActivePolicy('terms')}
                className="text-[#504539] hover:text-[#5e6540] transition-colors text-left"
              >
                Terms of Service
              </button>
            </li>
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h5 className="font-semibold text-sm uppercase tracking-widest mb-4 text-[#201b16]">Connect</h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button
                onClick={onOpenConsultation}
                className="text-[#5e6540] font-semibold hover:underline text-left"
              >
                Book a Consultation
              </button>
            </li>
            <li>
              <a href="mailto:hello@cozyretreat.com" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                hello@cozyretreat.com
              </a>
            </li>
            <li>
              <a href={`tel:${PROPERTY_INFO.phone.replace(/\s/g, '')}`} className="text-[#504539] hover:text-[#5e6540] transition-colors">
                {PROPERTY_INFO.phone}
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/lofty.stay?evlk=MWk2ZWNtZHFic3NrYw==" target="_blank" rel="noreferrer" className="text-[#504539] hover:text-[#5e6540] transition-colors">
                Instagram @Loftystay
              </a>
            </li>
          </ul>
        </div>

        {/* Visit */}
        <div>
          <h5 className="font-semibold text-sm uppercase tracking-widest mb-4 text-[#201b16]">Visit</h5>
          <a
            href="https://maps.google.com/?q=No:4/297,+Selas+Road,+Palada,+Ketti,+Udagamandalam,+Ooty-643001,+Tamil+Nadu"
            target="_blank"
            rel="noreferrer"
            className="flex items-start gap-2 text-sm text-[#504539] hover:text-[#5e6540] transition-colors leading-relaxed"
          >
            <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#5e6540]" />
            <span>
              No: 4/297, Selas Road, Palada, Ketti,<br />
              Udagamandalam, Ooty &ndash; 643001,<br />
              Tamil Nadu
            </span>
          </a>
        </div>
      </div>

      <div className="border-t border-[#dfd9d1] py-6 text-center text-xs text-[#504539]">
        <p>© 2026 Cozy Retreat. Organic Spaces. Inspired Living.</p>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div className="fixed inset-0 bg-[#201b16]/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#F8F3EA] max-w-xl w-full rounded-3xl p-8 border border-[#dfd9d1] relative max-h-[80vh] overflow-y-auto">
            <div className="flex items-center gap-3 mb-4">
              {activePolicy === 'privacy' ? <Shield className="w-6 h-6 text-[#5e6540]" /> : <FileText className="w-6 h-6 text-[#5e6540]" />}
              <h3 className="font-serif text-2xl font-bold text-[#201b16]">
                {activePolicy === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
            </div>

            <div className="text-xs text-[#504539] leading-relaxed space-y-3 mb-6 font-sans">
              {activePolicy === 'privacy' ? (
                <>
                  <p>At Cozy Retreat, we respect your privacy and handle all consultation requests and client project information with strict confidentiality.</p>
                  <p>We do not sell, rent, or share personal contact info, floorplans, or room photographs with third parties.</p>
                </>
              ) : (
                <>
                  <p>All design concepts, photorealistic renderings, and specification schedules produced by Cozy Retreat remain intellectual property until full contract execution.</p>
                  <p>Consultation availability and estimated project turnaround schedules are subject to trade procurement availability.</p>
                </>
              )}
            </div>

            <button
              onClick={() => setActivePolicy(null)}
              className="w-full bg-[#5e6540] text-[#F8F3EA] py-3 rounded-full text-xs font-semibold tracking-widest uppercase"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
