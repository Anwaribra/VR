import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import TiltCard from './TiltCard';

export default function CampaignsSection() {
  const [selectedPoster, setSelectedPoster] = useState(null);

  const posters = [
    {
      id: 'poster-1',
      title: 'THINK OUTSIDE THE BOX',
      subTitle: 'بنفكر برا الصندوق مش بنمشي معا القطيع',
      img: '/assets/campaigns/poster_outside_box.png',
      desc: 'WE THINK OUTSIDE THE BOX, NOT WITH THE HERD. Art direction engineered to disrupt category norms.',
      span: 'md:col-span-6 aspect-[4/5]'
    },
    {
      id: 'poster-2',
      title: 'THE RIGHT MOVE',
      subTitle: 'الخطوة الصح تصنع الفرق كله',
      img: '/assets/campaigns/poster_chess_move.png',
      desc: 'The right move makes all the difference. Strategic creative execution designed for market leadership.',
      span: 'md:col-span-6 aspect-[4/5]'
    },
    {
      id: 'poster-3',
      title: 'RESTAURANT & CULINARY MARKETING',
      subTitle: 'ونسوق لمطاعم',
      img: '/assets/campaigns/poster_chef_restaurant.png',
      desc: 'Tailored sensory visual marketing crafted specifically for cafés, restaurants, and gastronomy concepts.',
      span: 'md:col-span-4 aspect-[4/5]'
    },
    {
      id: 'poster-4',
      title: 'FOCUS ON RESULTS',
      subTitle: 'FOCUS FOCUS RESULTS',
      img: '/assets/campaigns/poster_focus.png',
      desc: 'Unwavering focus on creative precision and measurable campaign outcomes.',
      span: 'md:col-span-4 aspect-[4/5]'
    },
    {
      id: 'poster-5',
      title: 'IDEAS THAT WIN',
      subTitle: 'احنا بنختار الفكره الي تنجح مشروعك',
      img: '/assets/campaigns/poster_spotlight.png',
      desc: 'Selecting high-impact concepts that elevate your brand story and customer engagement.',
      span: 'md:col-span-4 aspect-[4/5]'
    }
  ];

  return (
    <section id="campaigns" className="w-full py-24 sm:py-36 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 liquid-glass-pill px-4 py-1.5 text-[11px] font-mono font-bold tracking-[0.25em] text-neutral-300 uppercase mb-3">
              <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" />
              <span>[ CREATIVE MANIFESTO & CAMPAIGNS ]</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase">
              STUDIO MANIFESTO & VISUAL ART
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            Minimalist editorial art direction and campaign posters crafted by Abdallah Khaled for VR MEDIA.
          </p>
        </div>

        {/* FEATURED SPOTLIGHT SHOWCASE (Animated Video GIF Showcase) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full rounded-[28px] sm:rounded-[36px] overflow-hidden bg-gradient-to-b from-[#09090e] to-[#040406] border border-white/15 shadow-2xl p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-10"
        >
          {/* Animated GIF Container */}
          <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden border border-white/10 bg-black aspect-[3/4] sm:aspect-video lg:aspect-[4/5] relative group shadow-2xl">
            <img
              src="/assets/showcase_anim.gif"
              alt="VR Media Animated Showcase"
              className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 z-10 liquid-glass-pill px-4 py-2">
              <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                MOTION SHOWCASE ANIMATION
              </span>
            </div>
          </div>

          {/* Statement Text */}
          <div className="w-full lg:w-1/2 space-y-6 text-left">
            <span className="text-xs font-mono tracking-[0.3em] text-neutral-400 uppercase">
              CREATIVE VISION &bull; VR MEDIA
            </span>
            <h3 className="font-heading font-black text-3xl sm:text-5xl text-white uppercase tracking-tight leading-tight">
              WE DON’T FOLLOW TRENDS. WE CREATE THEM.
            </h3>
            <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
              Every story we tell is built on strategic art direction, high-contrast lighting, and visual distinction that elevates modern brands above the noise.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="liquid-glass-pill px-4 py-2 text-xs font-mono tracking-wider text-neutral-300 uppercase">
                ART DIRECTION
              </div>
              <div className="liquid-glass-pill px-4 py-2 text-xs font-mono tracking-wider text-neutral-300 uppercase">
                CAMPAIGN POSTERS
              </div>
              <div className="liquid-glass-pill px-4 py-2 text-xs font-mono tracking-wider text-neutral-300 uppercase">
                COMMERCIAL MOTION
              </div>
            </div>
          </div>
        </motion.div>

        {/* 5 BRAND GRAPHIC POSTERS MASONRY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {posters.map((poster, idx) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative ${poster.span}`}
            >
              <TiltCard className="w-full h-full">
                <div
                  data-cursor="view"
                  onClick={() => setSelectedPoster(poster)}
                  className="group relative w-full h-full rounded-[24px] sm:rounded-[30px] overflow-hidden bg-neutral-950 border border-white/15 cursor-pointer shadow-xl flex flex-col justify-end"
                >
                  {/* Poster Image */}
                  <img
                    src={poster.img}
                    alt={poster.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.92] group-hover:brightness-100"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Bottom Text Label */}
                  <div className="relative z-10 p-6 sm:p-8 space-y-2">
                    <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-neutral-400 uppercase block">
                      {poster.subTitle}
                    </span>
                    <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight uppercase group-hover:text-white transition-colors">
                      {poster.title}
                    </h4>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for Poster View */}
      <AnimatePresence>
        {selectedPoster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[90vh] bg-[#09090d] border border-white/20 rounded-[28px] overflow-hidden p-6 flex flex-col md:flex-row items-center gap-6 shadow-2xl"
            >
              <button
                onClick={() => setSelectedPoster(null)}
                className="absolute top-4 right-4 z-20 liquid-glass-btn p-2 rounded-full text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-1/2 max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img
                  src={selectedPoster.img}
                  alt={selectedPoster.title}
                  className="max-h-[68vh] w-auto object-contain"
                />
              </div>

              <div className="w-full md:w-1/2 space-y-4 text-left p-2">
                <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
                  {selectedPoster.subTitle}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-4xl text-white uppercase tracking-tight">
                  {selectedPoster.title}
                </h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  {selectedPoster.desc}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
