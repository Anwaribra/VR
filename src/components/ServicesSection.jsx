import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export default function ServicesSection({ onOpenContact }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="services" className="w-full py-20 sm:py-28 md:py-40 px-4 sm:px-8 md:px-12 bg-[#030305] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-20 pb-6 border-b border-white/10 gap-4 sm:gap-6">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              [ CORE CAPABILITIES ]
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mt-2">
              WHAT WE CREATE
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            Tailored visual storytelling services engineered to enhance brand perception across cafés, products, campaigns, and events.
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Horizontal Rows */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
            {SERVICES.map((service, idx) => {
              const isActive = activeIdx === idx;

              return (
                <div key={service.num} className="flex flex-col">
                  <div
                    data-cursor="open"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      setActiveIdx(idx);
                      if (onOpenContact) onOpenContact();
                    }}
                    className="group relative py-6 sm:py-8 px-2 sm:px-4 cursor-pointer transition-colors duration-300 hover:bg-white/[0.02] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs sm:text-sm font-bold text-neutral-400 group-hover:text-white transition-colors">
                        {service.num}
                      </span>
                      <div>
                        <h3 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white tracking-tight uppercase group-hover:translate-x-1 transition-transform duration-300">
                          {service.title}
                        </h3>
                        <p className="text-xs text-neutral-400 font-light mt-1 max-w-md">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="self-end sm:self-auto flex items-center gap-2 text-white/50 group-hover:text-white transition-all duration-300">
                      <span className="text-[10px] font-mono tracking-widest hidden sm:inline-block opacity-0 group-hover:opacity-100 transition-opacity">
                        START PROJECT
                      </span>
                      <div className="p-2.5 sm:p-3 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Inline Mobile Image Preview */}
                  {isActive && (
                    <div className="block lg:hidden my-3 rounded-2xl overflow-hidden aspect-[16/9] border border-white/10 relative">
                      <img 
                        src={service.previewImg} 
                        alt={service.title} 
                        className="w-full h-full object-cover filter brightness-[0.8]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex items-end">
                        <p className="text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                          [{service.num}] {service.title} VISUAL PREVIEW
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Liquid Glass Preview Card */}
          <div className="lg:col-span-5 hidden lg:block sticky top-32">
            <div className="liquid-glass-card p-4 aspect-[4/5] relative overflow-hidden flex flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.img
                  key={SERVICES[activeIdx].num}
                  src={SERVICES[activeIdx].previewImg}
                  alt={SERVICES[activeIdx].title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full object-cover filter brightness-[0.8]"
                />
              </AnimatePresence>

              <div className="relative z-10 p-6 liquid-glass-pill backdrop-blur-xl">
                <span className="font-mono text-xs font-bold text-neutral-300 tracking-widest block mb-1">
                  [{SERVICES[activeIdx].num}] CAPABILITY
                </span>
                <h4 className="font-heading font-black text-2xl text-white uppercase tracking-tight">
                  {SERVICES[activeIdx].title}
                </h4>
                <p className="text-xs text-neutral-300 font-light mt-2">
                  {SERVICES[activeIdx].description}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
