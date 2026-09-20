import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function ServicesSection({ onOpenContact, lang = 'en' }) {
  const [activeService, setActiveService] = useState(0);

  const t = TRANSLATIONS[lang].services;

  return (
    <section id="services" className="w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden scroll-mt-28">
      
      {/* Ambient Background Backlight */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        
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

        {/* 4 Focused Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: 4 Category Cards */}
          <div className="lg:col-span-7 space-y-4">
            {SERVICES.map((service, idx) => {
              const isActive = activeService === idx;
              const title = lang === 'ar' && service.titleAr ? service.titleAr : service.title;
              const description = lang === 'ar' && service.descriptionAr ? service.descriptionAr : service.description;
              const deliverables = lang === 'ar' && service.deliverablesAr ? service.deliverablesAr : service.deliverables;

              return (
                <motion.div
                  key={service.id || service.num}
                  onClick={() => setActiveService(idx)}
                  className={`p-6 sm:p-7 rounded-[20px] sm:rounded-[24px] border transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-gradient-to-r from-[#0c0c14] to-[#07070c] border-white/30 shadow-2xl scale-[1.01]' 
                      : 'bg-white/[0.015] border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span className={`text-xs font-mono font-medium ${isActive ? 'text-white' : 'text-neutral-500'}`}>
                        [{service.num}]
                      </span>
                      <h3 className="font-heading font-bold text-base sm:text-xl text-white">
                        {title}
                      </h3>
                    </div>

                    <div className={`p-1.5 rounded-full border transition-all ${
                      isActive ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-neutral-500'
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Body Content & Concrete Deliverables */}
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-3">
                    <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                      {description}
                    </p>

                    {/* Deliverable Tags */}
                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono text-neutral-400 uppercase">Deliverables:</span>
                      {deliverables.map((item, dIdx) => (
                        <span 
                          key={dIdx}
                          className="text-[10px] font-mono text-neutral-200 bg-white/10 px-2.5 py-1 rounded-full border border-white/15"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Visual Preview Card */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[480px] rounded-[24px] sm:rounded-[32px] overflow-hidden border border-white/15 bg-neutral-950 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                src={SERVICES[activeService].previewImg}
                alt={SERVICES[activeService].title}
                className="w-full h-full object-cover filter brightness-[0.9] contrast-[1.05]"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-5 left-5 right-5 z-10 liquid-glass-pill p-4 space-y-1 text-left rtl:text-right">
              <span className="text-[10px] font-mono text-neutral-400">
                [{SERVICES[activeService].num}] · Deliverables Preview
              </span>
              <h4 className="font-heading font-bold text-sm sm:text-base text-white">
                {lang === 'ar' && SERVICES[activeService].titleAr ? SERVICES[activeService].titleAr : SERVICES[activeService].title}
              </h4>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
