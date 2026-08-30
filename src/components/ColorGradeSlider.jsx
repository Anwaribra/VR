import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';

export default function ColorGradeSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <section className="w-full py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 select-none">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-6">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              [ ART DIRECTION & COLOR ]
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight uppercase mt-2">
              THE VR COLOR TOUCH
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            Drag the interactive slider to compare raw camera input against VR Media's signature cinematic color grade and tone direction.
          </p>
        </div>

        {/* Interactive Before/After Frame Container */}
        <div 
          ref={containerRef}
          onMouseDown={(e) => {
            isDragging.current = true;
            handleMove(e.clientX);
          }}
          onMouseUp={() => { isDragging.current = false; }}
          onMouseLeave={() => { isDragging.current = false; }}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[380px] sm:h-[550px] md:h-[650px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-white/15 bg-neutral-950 shadow-2xl cursor-ew-resize"
        >
          {/* LAYER 1: GRADED CINEMATIC IMAGE (Background) */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="/assets/portfolio/project_2.jpg"
              alt="VR Cinematic Grade"
              className="w-full h-full object-cover filter brightness-[1.05] contrast-[1.15] saturate-[1.2]"
            />
            {/* Graded Glass Badge */}
            <div className="absolute top-6 right-6 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-white uppercase shadow-lg">
              VR CINEMATIC GRADE
            </div>
          </div>

          {/* LAYER 2: RAW UNGRADED IMAGE (Clipped Foreground) */}
          <div 
            className="absolute inset-0 h-full overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src="/assets/portfolio/project_2.jpg"
              alt="Raw Ungraded Input"
              className="absolute top-0 left-0 h-full max-w-none filter brightness-[0.8] contrast-[0.8] saturate-[0.6] sepia-[0.2]"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            />
            {/* Raw Glass Badge */}
            <div className="absolute top-6 left-6 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-400 uppercase shadow-lg">
              RAW UNGRADED INPUT
            </div>
          </div>

          {/* SPLIT SLIDER HANDLE */}
          <div 
            className="absolute top-0 bottom-0 z-30 w-[2px] bg-white cursor-ew-resize shadow-[0_0_20px_rgba(255,255,255,0.8)]"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 liquid-glass-pill p-3 sm:p-4 text-white shadow-2xl flex items-center justify-center">
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
