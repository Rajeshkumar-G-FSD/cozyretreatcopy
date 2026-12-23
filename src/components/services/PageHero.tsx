import React from 'react';
import { motion } from 'motion/react';
import { WhatsAppIcon } from '../home/WhatsAppIcon';
import { openAssistant } from '../assistant/ChatAssistant';
import type { TopicId } from '../assistant/flows';

type Props = { eyebrow: string; title: string; text: string; image?: string; imageAlt?: string; children?: React.ReactNode };

export const PageHero: React.FC<Props> = ({ eyebrow, title, text, image, imageAlt = '', children }) => (
  <section className="relative min-h-[78svh] flex items-end overflow-hidden bg-[#2F3A29]">
    {image && (
      <motion.img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/40" />
    <div className="relative w-full max-w-[1224px] mx-auto px-4 pt-32 pb-16 md:pb-24 text-white">
      <motion.p
        className="uppercase tracking-[0.3em] text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        className="font-display text-[52px] md:text-[96px] leading-none mt-3"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.9 }}
      >
        {title}
      </motion.h1>
      <motion.p
        className="max-w-[680px] mt-5 text-base md:text-lg text-white/90 leading-[1.8]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.8 }}
      >
        {text}
      </motion.p>
      {children && (
        <motion.div
          className="flex flex-wrap gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

export const scrollToForm = (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
};

export const HeroButton: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <a
    href="#enquiry"
    onClick={scrollToForm}
    className="inline-flex items-center rounded-full bg-white text-[#2F3A29] px-7 py-3 text-sm font-medium uppercase tracking-[0.15em] hover:bg-[#DBE2DD]"
  >
    {children}
  </a>
);

export const AssistantButton: React.FC<{ topic: TopicId }> = ({ topic }) => (
  <button
    type="button"
    onClick={() => openAssistant(topic)}
    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-7 py-3 text-sm font-medium uppercase tracking-[0.15em] hover:bg-[#1ebe5a]"
  >
    <WhatsAppIcon /> Chat to book
  </button>
);
