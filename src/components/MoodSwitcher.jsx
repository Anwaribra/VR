import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function MoodSwitcher() {
  const [currentMood, setCurrentMood] = useState('dark');

  const moods = [
    { id: 'dark', label: 'CINEMATIC' },
    { id: 'neon', label: 'NEON' },
    { id: 'mono', label: 'MONO' }
  ];

  const handleMoodChange = (moodId) => {
    setCurrentMood(moodId);
    const root = document.documentElement;

    if (moodId === 'neon') {
      root.style.setProperty('--bg-deep', '#04040d');
      root.style.setProperty('--glass-border-light', 'rgba(56, 189, 248, 0.4)');
      root.style.setProperty('--glass-highlight', 'inset 0 1px 0 0 rgba(56, 189, 248, 0.5)');
    } else if (moodId === 'mono') {
      root.style.setProperty('--bg-deep', '#000000');
      root.style.setProperty('--glass-border-light', 'rgba(255, 255, 255, 0.5)');
      root.style.setProperty('--glass-highlight', 'inset 0 1px 0 0 rgba(255, 255, 255, 0.6)');
    } else {
      root.style.setProperty('--bg-deep', '#030305');
      root.style.setProperty('--glass-border-light', 'rgba(255, 255, 255, 0.2)');
      root.style.setProperty('--glass-highlight', 'inset 0 1px 0 0 rgba(255, 255, 255, 0.25)');
    }
  };

  return (
    <div className="liquid-glass-pill p-1 flex items-center gap-1 shadow-2xl">
      <div className="px-2 py-1 flex items-center gap-1 text-[9px] font-mono font-bold tracking-widest text-neutral-400 uppercase hidden sm:flex">
        <Sparkles className="w-3 h-3 text-white" />
        <span>MOOD</span>
      </div>

      {moods.map((m) => (
        <button
          key={m.id}
          onClick={() => handleMoodChange(m.id)}
          className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-300 ${
            currentMood === m.id
              ? 'bg-white text-black shadow-md'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
