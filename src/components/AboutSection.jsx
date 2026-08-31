import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function AboutSection({ lang = 'en' }) {
  const containerRef = useRef(null);
  const [showFounderModal, setShowFounderModal] = useState(false);

  const t = TRANSLATIONS[lang].about;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const ySubject = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section id="about" ref={containerRef} className="w-full py-20 sm:py-28 md:py-44 px-4 sm:px-8 md:px-12 bg-[#030305] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-10 sm:mb-16">
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
            {t.tag}
          </span>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Statement & Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight uppercase leading-[1.05]">
              {t.headline1}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-400">
                {t.headline2}
              </span><br />
              {t.headline3}
            </h2>

            <div className="space-y-4 max-w-xl text-neutral-300 font-light text-sm sm:text-base md:text-lg leading-relaxed border-l border-white/20 pl-4 sm:pl-6">
              <p>
                {t.desc1}
              </p>
              <p className="text-xs sm:text-sm text-neutral-400">
                {t.desc2}
              </p>
            </div>

            {/* Interactive Founder Glass Card Badge */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowFounderModal(true)}
              data-cursor="open"
              className="inline-flex items-center gap-3.5 sm:gap-4 liquid-glass-pill px-4 py-2.5 sm:px-6 sm:py-3 cursor-pointer border border-white/20 hover:border-white/40 transition-all shadow-xl group"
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
                <p className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase group-hover:text-white transition-colors flex items-center gap-1.5">
                  <span>{STUDIO_INFO.founder}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </p>
                <p className="text-[9px] sm:text-[10px] text-neutral-400 tracking-widest uppercase">{t.role}</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Official VR MEDIA Brand Emblem */}
          <div 
            className="lg:col-span-5 relative h-[380px] sm:h-[480px] flex items-center justify-center rounded-[24px] sm:rounded-[32px] bg-gradient-to-b from-[#09090f] to-[#040406] border border-white/15 overflow-hidden shadow-2xl group"
          >
            <motion.div 
              style={{ y: yText }}
              className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none select-none"
            >
              <span className="font-heading font-black text-6xl sm:text-[120px] uppercase text-white/10 tracking-tighter">
                STUDIO
              </span>
            </motion.div>

            <motion.div
              style={{ y: ySubject }}
              className="relative z-20 w-full h-full flex flex-col items-center justify-center p-8 pointer-events-none"
            >
              <img
                src="/assets/brand/logo.png"
                alt="VR MEDIA Logo"
                className="h-[45%] max-h-[200px] w-auto object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)] group-hover:scale-105 transition-transform duration-700"
              />
              <span className="font-heading font-black text-2xl sm:text-3xl text-white tracking-[0.2em] uppercase mt-4">
                VR MEDIA
              </span>
              <span className="font-mono text-xs text-neutral-400 tracking-[0.3em] uppercase mt-1">
                CREATIVE MEDIA STUDIO
              </span>
            </motion.div>

            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 liquid-glass-pill px-3 py-1.5 sm:px-4 sm:py-2">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                VR MEDIA &bull; EST. 2026
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* FOUNDER SPOTLIGHT MODAL */}
      <AnimatePresence>
        {showFounderModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-3xl overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[92vh] bg-[#08080c] border border-white/20 rounded-[28px] sm:rounded-[36px] overflow-y-auto p-6 sm:p-10 flex flex-col gap-8 shadow-2xl"
            >
              <button
                onClick={() => setShowFounderModal(false)}
                className="absolute top-6 right-6 z-30 liquid-glass-btn p-2.5 rounded-full text-white/80 hover:text-white transition-colors"
                aria-label="Close founder modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-white/10 relative shadow-2xl flex items-center justify-center min-h-[280px] max-h-[420px] bg-gradient-to-b from-[#09090f] to-black">
                <img
                  src="/assets/brand/founder_seated.png"
                  alt="Abdallah Khaled - Founder & Marketing Specialist"
                  className="w-full h-full max-h-[420px] object-contain filter brightness-[0.98] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 z-10 liquid-glass-pill px-4 py-2">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase">
                    {t.modalRole}
                  </span>
                </div>
              </div>

              <div className="space-y-6 max-w-3xl">
                <div className="space-y-2">
                  <span className="text-xs font-mono tracking-[0.3em] text-neutral-400 uppercase">
                    {t.modalTag}
                  </span>
                  <h3 className="font-heading font-black text-3xl sm:text-5xl text-white uppercase tracking-tight">
                    {STUDIO_INFO.founder}
                  </h3>
                  <p className="text-xs font-mono tracking-widest text-neutral-300 uppercase">
                    {t.modalRole}
                  </p>
                </div>

                <div className="space-y-4 text-neutral-300 font-light text-sm sm:text-base md:text-lg leading-relaxed border-l-2 border-white/20 pl-4 sm:pl-6">
                  <p>
                    {t.desc1}
                  </p>
                  <p>
                    {t.desc2}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-400 font-mono tracking-wider">
                    {t.quote}
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a
                    href={STUDIO_INFO.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-btn-primary px-8 py-3.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-2"
                  >
                    <span>{t.workWith}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={STUDIO_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-btn px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-neutral-300 hover:text-white"
                  >
                    INSTAGRAM @VR_MEDIA_EG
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
