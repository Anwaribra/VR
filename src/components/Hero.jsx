import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef(null);
  const bgVideoRef = useRef(null);
  const fgVideoRef = useRef(null);
  
  const [mobileVideoSrc, setMobileVideoSrc] = useState('/assets/hero_video.mp4');

  // Check if dedicated mobile video exists, fallback gracefully to hero_video.mp4
  useEffect(() => {
    const testVideo = document.createElement('video');
    testVideo.src = '/assets/hero_video_mobile.mp4';
    testVideo.oncanplay = () => {
      setMobileVideoSrc('/assets/hero_video_mobile.mp4');
    };
    testVideo.onerror = () => {
      setMobileVideoSrc('/assets/hero_video.mp4');
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Motion Refinement: Continuous Scene Transition
  // Video subtly scales from 1.0 to ~0.94, edges round from 0px to 36px, opacity shifts
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.8], [0, 36]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.65]);

  useEffect(() => {
    if (bgVideoRef.current) {
      bgVideoRef.current.play().catch(() => {});
    }
    if (fgVideoRef.current) {
      fgVideoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen h-[100dvh] min-h-[600px] flex flex-col justify-between items-center overflow-hidden bg-[#030305] select-none"
    >
      {/* Motion-Wrapped Hero Container */}
      <motion.div 
        style={{ 
          scale,
          borderRadius,
          opacity
        }}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden shadow-2xl transition-all duration-300"
      >
        {/* ================================================== */}
        {/* DESKTOP VIEWPORT: Full-Bleed Fullscreen Video      */}
        {/* ================================================== */}
        <div className="hidden md:block absolute inset-0 w-full h-full">
          <video
            ref={bgVideoRef}
            src="/assets/hero_video.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05]"
          />
          {/* Subtle Dark Cinematic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-black/20 to-black/30 pointer-events-none" />
        </div>

        {/* ================================================== */}
        {/* MOBILE VIEWPORT: DUAL-LAYER VIDEO TREATMENT        */}
        {/* ================================================== */}
        <div className="block md:hidden absolute inset-0 w-full h-full">
          
          {/* 1. BACKGROUND LAYER (Blurred, Scaled, Darkened) */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <video
              src={mobileVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center filter blur-3xl scale-125 opacity-40 brightness-[0.7]"
            />
            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-black/30 to-black/50 pointer-events-none" />
          </div>

          {/* 2. FOREGROUND LAYER (Contained 16:9, Preserved Typography, Centered) */}
          <div className="absolute inset-0 w-full h-full flex items-center justify-center p-2 z-10 pointer-events-none">
            <video
              ref={fgVideoRef}
              src={mobileVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-h-[75vh] object-contain filter brightness-[0.98] contrast-[1.05] drop-shadow-[0_20px_35px_rgba(0,0,0,0.9)]"
            />
          </div>

        </div>
      </motion.div>

      {/* Top Spacing for Navbar */}
      <div className="relative z-10 pt-28 md:pt-32" />

      {/* Center Viewport Space */}
      <div className="flex-1" />

      {/* Hero Bottom: Minimal Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 pb-8 sm:pb-12 flex flex-col items-center gap-2"
      >
        <a 
          href="#statement"
          className="flex flex-col items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.3em] text-neutral-300 hover:text-white transition-colors uppercase group"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="p-2 sm:p-2.5 rounded-full border border-white/20 bg-black/40 backdrop-blur-md group-hover:border-white/50 shadow-xl"
          >
            <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
