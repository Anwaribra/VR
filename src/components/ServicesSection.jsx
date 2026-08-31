import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function ServicesSection({ onOpenContact, lang = 'en' }) {
  const [activeService, setActiveService] = useState(0);

  const t = TRANSLATIONS[lang].services;

  return (
    <section id="services" className="w-full py-20 sm:py-32 md:py-44 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden">
      
      {/* Background Specular Glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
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
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Interactive Service List + Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Interactive Service Accordion Rows */}
          <div className="lg:col-span-7 space-y-3">
            {SERVICES.map((service, idx) => {
              const isActive = activeService === idx;
              const title = lang === 'ar' && service.titleAr ? service.titleAr : service.title;
              const description = lang === 'ar' && service.descriptionAr ? service.descriptionAr : service.description;

              return (
                <motion.div
                  key={service.num}
                  onClick={() => setActiveService(idx)}
                  className={`p-6 sm:p-8 rounded-[20px] sm:rounded-[24px] border transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-gradient-to-r from-[#0c0c12] to-[#07070b] border-white/25 shadow-2xl scale-[1.01]' 
                      : 'bg-white/[0.01] border-white/10 hover:border-white/20 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className={`text-xs font-mono font-bold tracking-widest ${isActive ? 'text-white' : 'text-neutral-500'}`}>
                        [{service.num}]
                      </span>
                      <h3 className="font-heading font-black text-lg sm:text-2xl text-white tracking-tight uppercase">
                        {title}
                      </h3>
                    </div>

                    <div className={`p-2 rounded-full border transition-all ${
                      isActive ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-neutral-500'
                    }`}>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Expandable Body */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-white/10 space-y-4"
                      >
                        <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                          {description}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-4">
                          <a
                            href={STUDIO_INFO.socials.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="liquid-glass-btn px-4 py-2 text-[11px] font-bold tracking-wider text-white uppercase flex items-center gap-2"
                          >
                            <span>{t.startProject}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Visual Preview */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[520px] rounded-[28px] sm:rounded-[36px] overflow-hidden border border-white/15 bg-neutral-950 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                src={SERVICES[activeService].previewImg}
                alt={SERVICES[activeService].title}
                className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.05]"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

            <div className="absolute bottom-6 left-6 right-6 z-10 liquid-glass-pill p-5 space-y-1 text-left rtl:text-right">
              <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-300 uppercase">
                [{SERVICES[activeService].num}] &bull; PREVIEW
              </span>
              <h4 className="font-heading font-black text-lg text-white uppercase">
                {lang === 'ar' && SERVICES[activeService].titleAr ? SERVICES[activeService].titleAr : SERVICES[activeService].title}
              </h4>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
