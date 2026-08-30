import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function TextMasking() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yText1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yText2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yText3 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const ySubject1 = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const scaleSubject = useTransform(scrollYProgress, [0.2, 0.8], [0.96, 1.04]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-16 sm:py-28 md:py-40 px-4 sm:px-8 bg-[#030305] overflow-hidden select-none space-y-16 sm:space-y-28"
    >
      {/* ----------------- COMPOSITION 1: "CREATE" & "FRAME" ----------------- */}
      <div 
        data-cursor="view"
        className="relative max-w-7xl mx-auto h-[440px] sm:h-[620px] md:h-[720px] flex items-center justify-center rounded-[24px] sm:rounded-[36px] bg-gradient-to-b from-[#09090e] to-[#040406] border border-white/10 overflow-hidden shadow-2xl"
      >
        {/* Ambient Specular Backlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] bg-white/[0.04] rounded-full blur-[120px] pointer-events-none" />

        {/* LAYER 1: Background Oversized Typography */}
        <motion.div 
          style={{ y: yText1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-2 text-center"
        >
          <span className="font-heading font-black text-5xl sm:text-[130px] md:text-[190px] lg:text-[250px] tracking-tighter uppercase text-white/10 leading-none drop-shadow-2xl">
            CREATE
          </span>
          <span className="font-heading font-light text-[10px] sm:text-xs md:text-sm tracking-[0.4em] uppercase text-neutral-400 mt-3">
            [ FRAME &bull; COMPOSITION &bull; ATMOSPHERE ]
          </span>
        </motion.div>

        {/* LAYER 2: Foreground Subject Cutout */}
        <motion.div
          style={{ y: ySubject1, scale: scaleSubject }}
          className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
        >
          <img
            src="/assets/subjects/subject_create.png"
            alt="Subject Cutout"
            className="h-[82%] max-h-[580px] w-auto object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* LAYER 3: Minimal Editorial Badge */}
        <div className="absolute bottom-4 left-4 sm:bottom-12 sm:left-12 z-30 liquid-glass-pill px-3.5 py-2 sm:px-5 sm:py-3 flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-white animate-ping" />
          <p className="text-[10px] sm:text-xs font-semibold tracking-widest text-white uppercase">
            EDITORIAL CAMPAIGN NO. 01
          </p>
        </div>
      </div>

      {/* ----------------- COMPOSITION 2: "VISUALS" & "FEEL" ----------------- */}
      <div 
        data-cursor="view"
        className="relative max-w-7xl mx-auto h-[420px] sm:h-[580px] md:h-[680px] flex items-center justify-center rounded-[24px] sm:rounded-[36px] bg-gradient-to-b from-[#060609] to-[#0a0a0f] border border-white/10 overflow-hidden shadow-2xl"
      >
        {/* LAYER 1: Background Oversized Typography */}
        <motion.div 
          style={{ y: yText2 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-2 text-center"
        >
          <span className="font-heading font-black text-4xl sm:text-[115px] md:text-[175px] lg:text-[230px] tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/10 to-transparent leading-none">
            VISUALS
          </span>
          <span className="font-heading font-light text-[10px] sm:text-xs md:text-sm tracking-[0.4em] uppercase text-neutral-400 mt-3">
            [ STORIES THAT BRANDS FEEL ]
          </span>
        </motion.div>

        {/* LAYER 2: Foreground Subject Cutout */}
        <motion.div
          style={{ y: ySubject1 }}
          className="relative z-20 w-full h-full flex items-center justify-center pointer-events-none"
        >
          <img
            src="/assets/subjects/subject_visuals.png"
            alt="Visual Subject"
            className="h-[80%] max-h-[520px] w-auto object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* LAYER 3: Glass Badge */}
        <div className="absolute top-4 right-4 sm:top-12 sm:right-12 z-30 liquid-glass-pill px-3.5 py-2 sm:px-5 sm:py-3">
          <p className="text-[9px] sm:text-[11px] font-mono font-medium tracking-widest text-neutral-300 uppercase">
            VR MEDIA &bull; ART DIRECTION
          </p>
        </div>
      </div>
    </section>
  );
}
