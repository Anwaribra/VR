import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function Hero({ lang = 'en' }) {
  const containerRef = useRef(null);

  const t = TRANSLATIONS[lang].hero;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Slow, cinematic continuous scene scaling transition
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.8], [0, 32]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.7]);

  const desktopHeroImg = "/hero/vr_media_hero_desktop.png";
  const mobileHeroImg = "/hero/vr_media_hero_mobile.png";

  return (
    <section
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      className="relative w-full h-screen h-[100dvh] min-h-[550px] flex flex-col justify-center items-center overflow-hidden bg-[#030305] select-none"
    >
      {/* Motion-Wrapped Hero Image Container */}
      <motion.div
        style={{
          scale,
          borderRadius,
          opacity
        }}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden shadow-2xl transition-all duration-300 pointer-events-none select-none"
      >
        {/* Full-Bleed High Quality Hero Image (Desktop & Mobile Optimized) */}
        <div 
          className="absolute inset-0 w-full h-full select-none pointer-events-none"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        >
          <picture className="w-full h-full block pointer-events-none select-none">
            <source media="(max-width: 767px)" srcSet={mobileHeroImg} />
            <source media="(min-width: 768px)" srcSet={desktopHeroImg} />
            <img
              src={desktopHeroImg}
              alt="VR MEDIA Hero Banner"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05] select-none pointer-events-none unselectable"
            />
          </picture>

          {/* Transparent Protection Shield Layer to prevent right-click/save */}
          <div 
            className="absolute inset-0 z-10 pointer-events-auto"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />

          {/* Subtle Ambient Dark Vignette & Gradient for Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-black/25 to-black/35 pointer-events-none z-0" />
        </div>
      </motion.div>

      {/* Center Viewport Typography Overlay (Refined, Small & Minimalist) */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-3xl mx-auto my-auto pt-16">
        {/* Main Headline (Refined Tasteful Size) */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl tracking-tight text-white uppercase leading-snug drop-shadow-[0_8px_25px_rgba(0,0,0,0.9)]"
        >
          READY TO TRANSFORM YOUR AGENCY
        </motion.h1>

        {/* Subtitle Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-neutral-300/90 max-w-lg font-normal leading-relaxed px-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]"
        >
          {lang === 'ar' 
            ? 'إنتاج محتوى سينمائي وتصوير احترافي وحملات بصرية تبرز تميز علامتك التجارية.'
            : 'Cinematic content, photography & visual campaigns crafted to make your brand stand out.'}
        </motion.p>

        {/* Single Small Liquid Glass CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-5 sm:mt-6"
        >
          <a
            href="#contact"
            className="liquid-glass-btn px-5 py-2 sm:px-6 sm:py-2.5 text-xs font-mono font-bold tracking-wider text-white border border-white/25 hover:border-white flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>{lang === 'ar' ? 'ابدأ مشروعك' : 'START A PROJECT'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/90" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
