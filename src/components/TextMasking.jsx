import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TRANSLATIONS } from '../data/translations';

export default function TextMasking({ lang = 'en' }) {
  const containerRef = useRef(null);

  const t = TRANSLATIONS[lang].textMasking;
  const isAr = lang === 'ar';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yText1 = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const yText2 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const yText3 = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const ySubject1 = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scaleSubject = useTransform(scrollYProgress, [0.2, 0.8], [0.97, 1.03]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-12 sm:py-24 md:py-36 px-3 sm:px-8 bg-[#030305] overflow-hidden select-none space-y-12 sm:space-y-24"
    >
      {/* ----------------- COMPOSITION 1: "CREATE" & "OUTSIDE THE BOX" ----------------- */}
      <div 
        data-cursor="view"
        className="relative max-w-7xl mx-auto h-[380px] sm:h-[580px] md:h-[700px] flex items-center justify-center rounded-[20px] sm:rounded-[36px] bg-gradient-to-b from-[#09090e] to-[#040406] border border-white/15 overflow-hidden shadow-2xl group"
      >
        {/* Ambient Specular Backlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[580px] h-[260px] sm:h-[580px] bg-white/[0.04] rounded-full blur-[100px] pointer-events-none" />

        {/* LAYER 1: Background Oversized Editorial Typography */}
        <motion.div 
          style={{ y: yText1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-2 text-center"
        >
          <span className={`font-heading font-black ${
            isAr ? 'text-4xl sm:text-[90px] md:text-[130px] lg:text-[170px]' : 'text-4xl sm:text-[130px] md:text-[190px] lg:text-[240px]'
          } tracking-tight uppercase text-white/10 leading-none drop-shadow-2xl`}>
            {t.createLabel}
          </span>
          <span className="font-heading font-light text-[9px] sm:text-xs md:text-sm tracking-normal uppercase text-neutral-400 mt-2 sm:mt-3 px-4">
            {t.createSub}
          </span>
        </motion.div>

        {/* LAYER 2: Official VR Media Brand Poster */}
        <motion.div
          style={{ y: ySubject1, scale: scaleSubject }}
          className="relative z-20 w-full h-full flex items-center justify-center p-4 sm:p-10 pointer-events-none"
        >
          <img
            src="/assets/campaigns/poster_outside_box.png"
            alt="WE THINK OUTSIDE THE BOX Poster"
            className="h-[84%] max-h-[320px] sm:max-h-[600px] w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] rounded-xl sm:rounded-2xl border border-white/10 group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        {/* LAYER 3: Minimal Editorial Badge */}
        <div className="absolute bottom-3 left-3 sm:bottom-10 sm:left-10 z-30 liquid-glass-pill px-3 py-1.5 sm:px-5 sm:py-3">
          <p className="text-[9px] sm:text-xs font-semibold tracking-wide text-white uppercase">
            {t.badge1}
          </p>
        </div>
      </div>

      {/* ----------------- COMPOSITION 2: "VISUALS" & "THE RIGHT MOVE" ----------------- */}
      <div 
        data-cursor="view"
        className="relative max-w-7xl mx-auto h-[380px] sm:h-[580px] md:h-[700px] flex items-center justify-center rounded-[20px] sm:rounded-[36px] bg-gradient-to-b from-[#060609] to-[#0a0a0f] border border-white/15 overflow-hidden shadow-2xl group"
      >
        {/* LAYER 1: Background Oversized Editorial Typography */}
        <motion.div 
          style={{ y: yText2 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-2 text-center"
        >
          <span className={`font-heading font-black ${
            isAr ? 'text-3xl sm:text-[80px] md:text-[120px] lg:text-[160px]' : 'text-3xl sm:text-[115px] md:text-[175px] lg:text-[230px]'
          } tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/10 to-transparent leading-none`}>
            {t.visualsLabel}
          </span>
          <span className="font-heading font-light text-[9px] sm:text-xs md:text-sm tracking-normal uppercase text-neutral-400 mt-2 sm:mt-3 px-4">
            {t.visualsSub}
          </span>
        </motion.div>

        {/* LAYER 2: Official VR Media Chess Move Poster */}
        <motion.div
          style={{ y: ySubject1 }}
          className="relative z-20 w-full h-full flex items-center justify-center p-4 sm:p-10 pointer-events-none"
        >
          <img
            src="/assets/campaigns/poster_chess_move.png"
            alt="The Right Move Poster"
            className="h-[84%] max-h-[320px] sm:max-h-[580px] w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] rounded-xl sm:rounded-2xl border border-white/10 group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        {/* LAYER 3: Glass Badge */}
        <div className="absolute top-3 right-3 sm:top-10 sm:right-10 z-30 liquid-glass-pill px-3 py-1.5 sm:px-5 sm:py-3">
          <p className="text-[8px] sm:text-[11px] font-mono font-medium tracking-wide text-neutral-300 uppercase">
            {t.badge2}
          </p>
        </div>
      </div>

      {/* ----------------- COMPOSITION 3: "RESULTS" & "FOCUS" ----------------- */}
      <div 
        data-cursor="view"
        className="relative max-w-7xl mx-auto h-[380px] sm:h-[580px] md:h-[700px] flex items-center justify-center rounded-[20px] sm:rounded-[36px] bg-gradient-to-b from-[#09090e] to-[#040406] border border-white/15 overflow-hidden shadow-2xl group"
      >
        {/* LAYER 1: Background Oversized Editorial Typography */}
        <motion.div 
          style={{ y: yText3 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-2 text-center"
        >
          <span className={`font-heading font-black ${
            isAr ? 'text-3xl sm:text-[80px] md:text-[120px] lg:text-[160px]' : 'text-3xl sm:text-[115px] md:text-[175px] lg:text-[230px]'
          } tracking-tight uppercase text-white/10 leading-none drop-shadow-2xl`}>
            {t.resultsLabel}
          </span>
          <span className="font-heading font-light text-[9px] sm:text-xs md:text-sm tracking-normal uppercase text-neutral-400 mt-2 sm:mt-3 px-4">
            {t.resultsSub}
          </span>
        </motion.div>

        {/* LAYER 2: Official VR Media Focus Poster */}
        <motion.div
          style={{ y: ySubject1 }}
          className="relative z-20 w-full h-full flex items-center justify-center p-4 sm:p-10 pointer-events-none"
        >
          <img
            src="/assets/campaigns/poster_focus.png"
            alt="Focus Results Poster"
            className="h-[84%] max-h-[320px] sm:max-h-[580px] w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)] rounded-xl sm:rounded-2xl border border-white/10 group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        {/* LAYER 3: Glass Badge */}
        <div className="absolute bottom-3 right-3 sm:bottom-10 sm:right-10 z-30 liquid-glass-pill px-3 py-1.5 sm:px-5 sm:py-3">
          <p className="text-[8px] sm:text-[11px] font-mono font-medium tracking-wide text-neutral-300 uppercase">
            {t.badge3}
          </p>
        </div>
      </div>
    </section>
  );
}
