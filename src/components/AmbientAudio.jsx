import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const gainNodeRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);

  const toggleSound = () => {
    if (!isPlaying) {
      // Initialize Web Audio API synth
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.001, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 3); // Soft cinematic volume
        gainNode.connect(ctx.destination);
        gainNodeRef.current = gainNode;

        // Sub bass drone frequency (55Hz A1 note)
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(55, ctx.currentTime);
        osc1.connect(gainNode);
        osc1.start();
        osc1Ref.current = osc1;

        // Warm harmonic detuned fifth (82.4Hz E2 note)
        const osc2 = ctx.createOscillator();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(82.4, ctx.currentTime);
        osc2.connect(gainNode);
        osc2.start();
        osc2Ref.current = osc2;

        setIsPlaying(true);
      } catch (e) {
        console.log("Web Audio API error: ", e);
      }
    } else {
      // Fade out sound
      if (gainNodeRef.current && audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1);
        setTimeout(() => {
          if (osc1Ref.current) osc1Ref.current.stop();
          if (osc2Ref.current) osc2Ref.current.stop();
          if (audioCtxRef.current) audioCtxRef.current.close();
          setIsPlaying(false);
        }, 1000);
      } else {
        setIsPlaying(false);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      className={`liquid-glass-btn px-4 py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase flex items-center gap-2 transition-all duration-300 ${
        isPlaying ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.4)]' : ''
      }`}
      aria-label="Toggle Cinematic Ambient Sound"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-black animate-pulse" />
          <span>CINEMATIC AUDIO: ON</span>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-neutral-400" />
          <span className="text-neutral-300">SOUNDSCAPE</span>
        </>
      )}
    </button>
  );
}
