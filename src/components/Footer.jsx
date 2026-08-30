import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="w-full bg-[#030305] border-t border-white/10 pt-16 pb-12 px-4 sm:px-8 md:px-12 text-white">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          
          {/* Left Studio Branding */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/brand/logo.png"
                alt="VR MEDIA Logo"
                className="h-7 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
              />
              <span className="font-heading font-black text-lg sm:text-xl tracking-[0.1em] text-white">
                VR MEDIA
              </span>
            </div>
            <p className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase">
              BY {STUDIO_INFO.founder.toUpperCase()}
            </p>
          </div>

          {/* Right Social Links */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
            <a
              href={STUDIO_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href={STUDIO_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              FACEBOOK
            </a>
            <a
              href={STUDIO_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              WHATSAPP
            </a>
            <a
              href={`mailto:${STUDIO_INFO.socials.email}`}
              className="hover:text-white transition-colors"
            >
              EMAIL
            </a>
          </div>

        </div>

        {/* Thin Glass Divider */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Bottom Credits & Refined Thinker Attribution */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-mono tracking-widest text-neutral-400 text-center md:text-left">
            &copy; {new Date().getFullYear()} VR MEDIA. ALL RIGHTS RESERVED.
          </p>

          {/* Ultra-Refined THINKER Attribution Pill with Cyan Glow */}
          <a
            href="https://www.thinkerlab.tech/en"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
            className="group relative inline-flex items-center gap-3.5 liquid-glass-pill px-5 py-2.5 border border-white/15 hover:border-cyan-400/50 transition-all duration-300 shadow-xl overflow-hidden"
          >
            {/* Ambient Cyan Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-400/15 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {/* Thinker Chrome Liquid Logo (Clean, Transparent, Crisp) */}
            <img
              src="/assets/brand/thinker_logo.png"
              alt="THINKER Logo"
              className="h-6 sm:h-7 w-auto object-contain filter drop-shadow-[0_0_12px_rgba(56,189,248,0.75)] group-hover:scale-110 transition-transform duration-300"
            />

            {/* Thinker Text with Cyan Glow */}
            <div className="flex items-center gap-2 font-mono tracking-widest text-xs">
              <span className="text-neutral-400 text-[11px] group-hover:text-neutral-200 transition-colors uppercase">
                CREATED BY
              </span>
              <span className="font-heading font-extrabold text-white text-xs group-hover:text-cyan-300 transition-colors uppercase tracking-wider">
                THINKER
              </span>
            </div>

            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
