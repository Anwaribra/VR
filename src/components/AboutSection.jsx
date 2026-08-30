import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STUDIO_INFO } from '../data/portfolioData';

export default function AboutSection() {
  const containerRef = useRef(null);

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
            [ STUDIO & FOUNDER ]
          </span>
        </div>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Editorial Statement & Copy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight uppercase leading-[1.05]">
              BUILT TO MAKE<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-400">
                GOOD BRANDS
              </span><br />
              LOOK BETTER.
            </h2>

            <div className="space-y-4 max-w-xl text-neutral-300 font-light text-sm sm:text-base md:text-lg leading-relaxed border-l border-white/20 pl-4 sm:pl-6">
              <p>
                VR Media is a young creative media studio founded by <strong className="font-semibold text-white">{STUDIO_INFO.founder}</strong>, focused on creating high-end, cinematic visual content for cafés, restaurants, products, and modern brands.
              </p>
              <p className="text-xs sm:text-sm text-neutral-400">
                We believe that every product, dish, space, and brand story deserves intentional art direction, precise lighting, and visual elegance.
              </p>
            </div>

            {/* Founder Glass Card */}
            <div className="inline-flex items-center gap-3 sm:gap-4 liquid-glass-pill px-4 py-2.5 sm:px-6 sm:py-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-neutral-800 border border-white/20 overflow-hidden flex items-center justify-center font-bold text-[11px] sm:text-xs text-white">
                AK
              </div>
              <div>
                <p className="text-[11px] sm:text-xs font-bold tracking-wider text-white uppercase">{STUDIO_INFO.founder}</p>
                <p className="text-[9px] sm:text-[10px] text-neutral-400 tracking-widest uppercase">FOUNDER & CREATIVE DIRECTOR</p>
              </div>
            </div>
          </div>

          {/* Right Column: Layered Subject Portrait Masking */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[480px] flex items-center justify-center rounded-[24px] sm:rounded-[32px] bg-gradient-to-b from-[#09090f] to-[#040406] border border-white/10 overflow-hidden shadow-2xl">
            
            {/* Background Layered Big Word */}
            <motion.div 
              style={{ y: yText }}
              className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none select-none"
            >
              <span className="font-heading font-black text-6xl sm:text-[120px] uppercase text-white/10 tracking-tighter">
                STUDIO
              </span>
            </motion.div>

            {/* Foreground Subject Image */}
            <motion.div
              style={{ y: ySubject }}
              className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
            >
              <img
                src="/assets/subjects/subject_about.png"
                alt="Abdallah Khaled Studio"
                className="h-[85%] w-auto object-contain filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.9)]"
              />
            </motion.div>

            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 liquid-glass-pill px-3 py-1.5 sm:px-4 sm:py-2">
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                VR MEDIA &bull; 2026
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
