import React from 'react';
import { motion } from 'framer-motion';
import { WORK_PROCESS } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function ProcessSection({ lang = 'en' }) {
  const t = TRANSLATIONS[lang].process;

  return (
    <section className="w-full py-20 sm:py-32 md:py-44 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              {t.tag}
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mt-2">
              {t.title}
            </h2>
          </div>
        </div>

        {/* 3-Step Grid Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {WORK_PROCESS.map((step, idx) => {
            const title = lang === 'ar' && step.titleAr ? step.titleAr : step.title;
            const desc = lang === 'ar' && step.descAr ? step.descAr : step.desc;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative p-8 sm:p-10 rounded-[28px] bg-gradient-to-b from-[#09090e] to-[#040406] border border-white/15 hover:border-white/30 transition-all duration-300 shadow-xl space-y-6 text-left rtl:text-right"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase">
                    {t.phase} {step.num}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center font-mono text-xs font-bold text-white">
                    0{idx + 1}
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight uppercase">
                  {title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
