import React, { useState, useRef, useCallback } from 'react';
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

  const imageSrc = "/assets/color_grade_zawaya.jpg";

  return (
    <section id="color-grade" className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">

        {/* Section Header — compact matching projects section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-4 sm:pb-6 gap-3 sm:gap-4 text-left rtl:text-right">
          <div>
            <div className="inline-block liquid-glass-pill px-3 py-1 text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.2em] text-neutral-400 uppercase mb-2">
              {t.tag}
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-[11px] sm:text-xs font-light text-neutral-400 max-w-sm leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Before / After Slider Box */}
        <div
          ref={containerRef}
          tabIndex={0}
          role="slider"
          aria-label="Color grade raw camera vs final color grade comparison slider"
          aria-valuenow={Math.round(sliderPosition)}
          aria-valuemin={0}
          aria-valuemax={100}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSliderPosition(prev => Math.max(0, prev - 5));
            if (e.key === 'ArrowRight') setSliderPosition(prev => Math.min(100, prev + 5));
          }}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative w-full h-[360px] sm:h-[540px] md:h-[640px] rounded-[24px] sm:rounded-[36px] overflow-hidden border border-white/15 bg-black cursor-ew-resize shadow-2xl group focus:outline-none focus:ring-2 focus:ring-white"
        >
          {/* AFTER IMAGE (Graded Cinematic) */}
          <img
            src={imageSrc}
            alt="VR Media Final Color Grade"
            className="absolute inset-0 w-full h-full object-cover filter brightness-[1.05] contrast-[1.12] saturate-[1.18]"
          />
          <div className="absolute top-6 right-6 z-20 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-white uppercase shadow-lg">
            {t.graded}
          </div>

          {/* BEFORE IMAGE (Raw Camera Flat Log Output) */}
          <div
            className="absolute inset-0 h-full overflow-hidden z-10"
            style={{ width: `${sliderPosition}%` }}
          >
            <img
              src={imageSrc}
              alt="Raw Camera Flat Log Output"
              className="absolute inset-0 w-full h-full object-cover max-w-none filter saturate-[0.35] contrast-[0.72] brightness-[1.18] sepia-[0.1]"
              style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            />
            <div className="absolute top-6 left-6 z-20 liquid-glass-pill px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest text-neutral-300 uppercase shadow-lg whitespace-nowrap">
              {t.raw}
            </div>
          </div>

          {/* SLIDER DIVIDER LINE */}
          <div
            className="absolute top-0 bottom-0 z-30 w-[2px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.9)] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full liquid-glass-pill flex items-center justify-center text-white border border-white/40 shadow-2xl bg-black/60 backdrop-blur-md">
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

