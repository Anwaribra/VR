import React from 'react';
import { motion } from 'framer-motion';
import { WORK_PROCESS } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function ProcessSection({ lang = 'en' }) {
  const t = TRANSLATIONS[lang].process;

  return (
    <section id="process" className="w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 sm:pb-8 gap-4 sm:gap-6">
          <div className="space-y-2">
            <span className="text-[10px] sm:text-xs font-mono font-medium tracking-widest text-neutral-400 uppercase">
              [{t.tag}]
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl md:text-5xl text-white tracking-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-300 max-w-md leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* 3-Step Practical Grid Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {WORK_PROCESS.map((step, idx) => {
            const title = lang === 'ar' && step.titleAr ? step.titleAr : step.title;
            const desc = lang === 'ar' && step.descAr ? step.descAr : step.desc;
            const deliverables = lang === 'ar' && step.deliverablesAr ? step.deliverablesAr : step.deliverables;

            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0.85, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative p-7 sm:p-8 rounded-[24px] bg-gradient-to-b from-[#08080d] to-[#040407] border border-white/15 hover:border-white/30 transition-all duration-300 shadow-xl space-y-5 text-left rtl:text-right"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold tracking-widest text-neutral-400 uppercase">
                    0{idx + 1} — {t.phase}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center font-mono text-xs font-bold text-white shadow-inner">
                    {step.num}
                  </div>
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  {title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                  {desc}
                </p>

                {/* Practical Deliverables Checklist */}
                {deliverables && (
                  <div className="pt-3 border-t border-white/10 space-y-2">
                    <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                      {t.deliverablesHeader || 'Deliverables & Expectations'}:
                    </span>
                    <ul className="space-y-1.5 text-xs text-neutral-300 font-light">
                      {deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
