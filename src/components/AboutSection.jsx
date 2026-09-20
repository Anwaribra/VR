import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function AboutSection({ lang = 'en' }) {
  const [showFounderModal, setShowFounderModal] = useState(false);

  const t = TRANSLATIONS[lang].about;

  return (
    <section id="about" className="w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header Tag */}
        <div className="space-y-2">
          <span className="text-[10px] sm:text-xs font-mono font-medium tracking-widest text-neutral-400 uppercase">
            [{t.tag}]
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight max-w-3xl">
            {t.title}
          </h2>
        </div>

        {/* 2-Column Personal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: First-Person Personal Statement */}
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="space-y-4 text-neutral-300 font-light text-sm sm:text-base leading-relaxed border-l-2 border-white/20 pl-4 sm:pl-6">
              <p>
                {t.statement1}
              </p>
              <p className="text-xs sm:text-sm text-neutral-400">
                {t.statement2}
              </p>
            </div>

            {/* Philosophy Tags */}
            <div className="pt-2 flex flex-wrap gap-2">
              {t.philosophyPills && t.philosophyPills.map((pill, idx) => (
                <span 
                  key={idx} 
                  className="text-[10px] font-mono text-neutral-300 bg-white/5 border border-white/15 px-3 py-1 rounded-full"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* Founder Glass Badge Button */}
            <div className="pt-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFounderModal(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowFounderModal(true); }}
                className="inline-flex items-center gap-3.5 sm:gap-4 liquid-glass-pill px-4 py-2.5 sm:px-6 sm:py-3 cursor-pointer border border-white/20 hover:border-white/40 transition-all shadow-xl group focus:outline-none focus:ring-2 focus:ring-white"
              >
                {/* Abdallah Khaled Avatar */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black border border-white/40 overflow-hidden shrink-0 group-hover:border-white transition-colors shadow-md p-0.5">
                  <img
                    src="/assets/brand/abdallah_avatar.png"
                    alt="Abdallah Khaled Avatar"
                    className="w-full h-full object-cover object-top rounded-full filter brightness-[1.05] contrast-[1.05]"
                  />
                </div>

                <div>
                  <p className="text-xs sm:text-sm font-bold tracking-wide text-white flex items-center gap-1.5">
                    <span>{STUDIO_INFO.founder}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </p>
                  <p className="text-[10px] text-neutral-400 font-mono uppercase">{t.role}</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Studio Emblem Card */}
          <div className="lg:col-span-5 relative h-[320px] sm:h-[420px] flex flex-col items-center justify-center rounded-[24px] sm:rounded-[32px] bg-gradient-to-b from-[#08080e] to-[#040406] border border-white/15 overflow-hidden shadow-2xl group p-8">
            <img
              src="/assets/brand/logo.png"
              alt="VR MEDIA Logo"
              className="h-[42%] max-h-[160px] w-auto object-contain filter drop-shadow-[0_0_25px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform duration-700"
            />
            <span className="font-heading font-bold text-xl sm:text-2xl text-white tracking-[0.15em] uppercase mt-4">
              VR MEDIA
            </span>
            <span className="font-mono text-[11px] text-neutral-400 mt-1 text-center">
              {t.studioContext}
            </span>
          </div>

        </div>
      </div>

      {/* FOUNDER SPOTLIGHT MODAL */}
      <AnimatePresence>
        {showFounderModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-3xl overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ duration: 0.35 }}
              className="relative w-full max-w-3xl max-h-[92vh] bg-[#08080c] border border-white/20 rounded-[24px] sm:rounded-[32px] overflow-y-auto p-6 sm:p-9 flex flex-col gap-6 shadow-2xl text-left rtl:text-right"
            >
              <button
                onClick={() => setShowFounderModal(false)}
                className="absolute top-5 right-5 z-30 liquid-glass-btn p-2 rounded-full text-white/80 hover:text-white transition-colors cursor-pointer"
                aria-label="Close founder modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full rounded-2xl overflow-hidden bg-black border border-white/10 relative shadow-2xl flex items-center justify-center min-h-[240px] max-h-[360px] bg-gradient-to-b from-[#09090f] to-black">
                <img
                  src="/assets/brand/founder_seated.png"
                  alt="Abdallah Khaled - Founder & Creative Director"
                  className="w-full h-full max-h-[360px] object-contain filter brightness-[0.98] contrast-[1.05]"
                />
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase">
                    [{t.role}]
                  </span>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                    {STUDIO_INFO.founder}
                  </h3>
                </div>

                <div className="space-y-3 text-neutral-300 font-light text-xs sm:text-sm leading-relaxed border-l-2 border-white/20 pl-4">
                  <p>{t.statement1}</p>
                  <p>{t.statement2}</p>
                </div>

                <div className="pt-2 flex items-center gap-4 flex-wrap">
                  <a
                    href={STUDIO_INFO.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-btn-primary px-6 py-3 rounded-full text-xs font-bold tracking-wider flex items-center gap-2 cursor-pointer"
                  >
                    <span>Contact Abdallah on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
