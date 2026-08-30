import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function ContextualCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState({ label: '', active: false });
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Completely disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Determine contextual cursor label based on hovered elements
      const target = e.target;
      const cursorTarget = target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const type = cursorTarget.getAttribute('data-cursor');
        if (type === 'view') {
          setCursorState({ label: 'VIEW →', active: true });
        } else if (type === 'play') {
          setCursorState({ label: 'PLAY', active: true });
        } else if (type === 'open') {
          setCursorState({ label: 'OPEN →', active: true });
        } else {
          setCursorState({ label: 'EXPLORE', active: true });
        }
      } else {
        setCursorState({ label: '', active: false });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isTouch || !cursorState.active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden hidden md:block">
      <motion.div
        animate={{
          x: position.x + 16,
          y: position.y + 16,
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.3 }}
        className="liquid-glass-pill px-3 py-1.5 backdrop-blur-xl border border-white/30 text-[10px] font-mono font-bold tracking-widest text-white shadow-2xl flex items-center gap-2"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <span>{cursorState.label}</span>
      </motion.div>
    </div>
  );
}
