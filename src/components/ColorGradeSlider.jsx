import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function ColorGradeSlider({ lang = 'en' }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const t = TRANSLATIONS[lang].colorSlider;

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <section className="w-full py-20 sm:py-32 md:py-40 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <div>
            <div className="inline-block liquid-glass-pill px-4 py-1.5 text-[11px] font-mono font-bold tracking-[0.25em] text-neutral-300 uppercase mb-3">
              {t.tag}
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase">
              {t.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Before / After Slider Box */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[360px] sm:h-[540px] md:h-[640px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-white/15 bg-black cursor-ew-resize shadow-2xl group"
        >
          {/* AFTER IMAGE (Graded Cinematic) */}
          <img
            src="/assets/portfolio/project_1.jpg"
            alt="VR Media Cinematic Color Grade"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.98] contrast-[1.08]"
          />
          <div className="absolute top-6 right-6 z-20 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-white uppercase">
            {t.graded}
          </div>

          {/* BEFORE IMAGE (Raw Camera - Desaturated & Flat) */}
          <div
            className="absolute inset-0 h-full overflow-hidden z-10"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src="/assets/portfolio/project_1.jpg"
              alt="Raw Camera Flat Log Output"
              className="absolute inset-0 w-full h-full object-cover max-w-none filter saturate-50 contrast-[0.8] brightness-[1.1] sepia-[0.1]"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            />
            <div className="absolute top-6 left-6 z-20 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase">
              {t.raw}
            </div>
          </div>

          {/* SLIDER DIVIDER LINE */}
          <div
            className="absolute top-0 bottom-0 z-30 w-[2px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full liquid-glass-pill flex items-center justify-center text-white border border-white/40 shadow-2xl">
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
