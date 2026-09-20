import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TRANSLATIONS } from '../data/translations';

export default function BrandIntro({ lang = 'en' }) {
  const sectionRef = useRef(null);
  
  const t = TRANSLATIONS[lang].brandIntro;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.95", "end 0.05"]
  });

  const opacityMain = useTransform(scrollYProgress, [0, 0.25], [0.85, 1]);
  const yMain = useTransform(scrollYProgress, [0, 0.25], [20, 0]);

  return (
    <section 
      id="statement"
      ref={sectionRef}
      className="relative w-full py-16 sm:py-24 md:py-32 px-6 sm:px-12 bg-[#030305] overflow-hidden flex flex-col justify-center items-center text-center scroll-mt-28"
    >
      {/* Background Subtle Specular Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        
        {/* Main Editorial Statement */}
        <motion.div 
          style={{ opacity: opacityMain, y: yMain }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-block liquid-glass-pill px-4 py-1.5 text-[11px] font-mono font-bold tracking-[0.25em] text-neutral-300 uppercase">
            {t.philosophyTag}
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1] uppercase">
            {t.slogan}
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg font-light leading-relaxed text-neutral-300">
            {t.supporting}
          </p>
        </motion.div>

        {/* Thin Specular Divider */}
        <div className="w-full max-w-2xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Trust Signals & Sector Badges */}
        {t.trustTag && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 uppercase inline-block">
              {t.trustTag}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {t.clientCategories.map((cat, idx) => (
                <div 
                  key={idx} 
                  className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all text-center"
                >
                  <span className="text-[11px] font-bold tracking-wider text-neutral-200 uppercase block">
                    {cat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
