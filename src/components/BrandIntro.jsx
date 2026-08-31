import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STUDIO_INFO } from '../data/portfolioData';

export default function BrandIntro() {
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.15"]
  });

  const opacityMain = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const yMain = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  const statementWords = ["“YOUR", "BRAND", "DESERVES", "TO", "BE", "SEEN", "DIFFERENTLY.”"];

  return (
    <section 
      id="statement"
      ref={sectionRef}
      className="relative w-full py-28 md:py-44 px-6 sm:px-12 bg-[#030305] overflow-hidden flex flex-col justify-center items-center text-center"
    >
      {/* Background Subtle Specular Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.02] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-24">
        
        {/* FIRST BLOCK: Main Agency Statement */}
        <motion.div 
          style={{ opacity: opacityMain, y: yMain }}
          className="space-y-6 max-w-5xl mx-auto"
        >
          {/* Main Title */}
          <h1 className="font-heading font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.1em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-500 drop-shadow-2xl">
            VR MEDIA
          </h1>

          {/* Main Headline */}
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white uppercase">
            WE CREATE VISUALS THAT<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
              MAKE BRANDS STAND OUT.
            </span>
          </h2>

          {/* Service Categories Bar */}
          <div className="pt-2">
            <span className="inline-block liquid-glass-pill px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.25em] text-neutral-300 uppercase">
              MARKETING MEDIA &nbsp;/&nbsp; VIDEO &nbsp;/&nbsp; CREATIVE CONTENT
            </span>
          </div>
        </motion.div>

        {/* Thin Specular Divider */}
        <div className="w-full max-w-3xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* SECOND BLOCK: Scroll-Revealed Editorial Statement */}
        <div className="max-w-5xl mx-auto space-y-10">
          <span className="text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase inline-block">
            [ CREATIVE PHILOSOPHY ]
          </span>

          <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1] uppercase text-white">
            {statementWords.map((word, i) => {
              const start = 0.35 + (i / statementWords.length) * 0.35;
              const end = start + 0.25;
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const wordOpacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);
              // eslint-disable-next-line react-hooks/rules-of-hooks
              const wordY = useTransform(scrollYProgress, [start, end], [20, 0]);

              return (
                <motion.span
                  key={i}
                  style={{ opacity: wordOpacity, y: wordY }}
                  className="inline-block mr-[0.25em] transition-colors duration-200"
                >
                  {word}
                </motion.span>
              );
            })}
          </h2>

          <p className="max-w-2xl mx-auto text-base sm:text-lg font-light leading-relaxed text-neutral-400">
            {STUDIO_INFO.description}
          </p>
        </div>

      </div>
    </section>
  );
}
