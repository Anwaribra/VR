import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable custom viewfinder cursor on non-touch devices with pointer mouse
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      // Check if hovering interactive elements
      const target = e.target;
      const isInteractive = target.closest('a, button, [role="button"], input, .cursor-pointer');
      setIsHovered(!!isInteractive);
    };

    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      {/* Central Crosshair Viewfinder */}
      <motion.div
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
          scale: isHovered ? 1.4 : 1,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.5 }}
        className={`w-12 h-12 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-[2px] transition-colors duration-200 ${
          isHovered ? 'bg-white/10 border-white text-white' : 'bg-transparent text-white/70'
        }`}
      >
        {/* Crosshair Lines */}
        <div className="w-1.5 h-[1px] bg-white/60 absolute left-1" />
        <div className="w-1.5 h-[1px] bg-white/60 absolute right-1" />
        <div className="h-1.5 w-[1px] bg-white/60 absolute top-1" />
        <div className="h-1.5 w-[1px] bg-white/60 absolute bottom-1" />

        {/* Center Target Dot */}
        <div className={`w-1 h-1 rounded-full ${isHovered ? 'bg-white scale-150 animate-ping' : 'bg-white/80'}`} />
      </motion.div>

      {/* Floating Camera Metadata HUD Tag */}
      <motion.div
        animate={{
          x: mousePosition.x + 20,
          y: mousePosition.y + 20,
          opacity: isHovered ? 1 : 0.6
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 280 }}
        className="liquid-glass-pill px-2.5 py-1 text-[9px] font-mono tracking-widest text-neutral-300 flex items-center gap-1.5 shadow-xl"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        <span>REC 4K</span>
        <span className="text-neutral-500">|</span>
        <span className="text-neutral-400">f/1.4</span>
      </motion.div>
    </div>
  );
}
