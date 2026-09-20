import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';

export default function CampaignsSection({ lang = 'en' }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [selectedPoster, setSelectedPoster] = useState(null);

  const t = TRANSLATIONS[lang].campaigns || {};
  const isAr = lang === 'ar';

  const posters = [
    {
      id: 'poster-1',
      title: 'WE THINK OUTSIDE THE BOX',
      titleAr: 'بنفكر خارج الصندوق',
      category: 'MANIFESTO 01',
      categoryAr: 'بيان إبداعي 01',
      img: '/assets/campaigns/poster_outside_box.png',
      desc: 'VR Media breaks free from template-based advertising. Every project begins with a bespoke moodboard, custom lighting, and an original visual script.',
      descAr: 'في VR Media بنفكر بشكل غير تقليدي ونبتعد تماماً عن القوالب الجاهزة والمكررة لتغيير انطباع العميل عن البراند.'
    },
    {
      id: 'poster-2',
      title: 'THE RIGHT MOVE',
      titleAr: 'الخطوة الصح تصنع الفرق',
      category: 'VISUAL STRATEGY',
      categoryAr: 'استراتيجية بصرية',
      img: '/assets/campaigns/poster_chess_move.png',
      desc: 'Calculated visual positioning that puts your brand steps ahead of local competitors.',
      descAr: 'توجيه بصري وتصوير حركي مدروس يضع براندك في المقدمة وفي المكانة التي يستحقها.'
    },
    {
      id: 'poster-3',
      title: 'FOCUS & RESULTS',
      titleAr: 'تركيز • نتائج فارقة',
      category: 'CAMPAIGN EXECUTION',
      categoryAr: 'تنفيذ الحملات',
      img: '/assets/campaigns/poster_focus.png',
      desc: 'Intense art direction focusing on light, texture, contrast, and emotional engagement.',
      descAr: 'تركيز إخراجي عالي على تفاصيل الضوء والملمس وتعميق ارتقاء الجمهور بالمنتج أو المكان.'
    },
    {
      id: 'poster-4',
      title: 'GASTRONOMY CINEMA',
      titleAr: 'سينما الطعام والكافيهات',
      category: 'CAFÉ & DINING',
      categoryAr: 'كافيهات ومطاعم',
      img: '/assets/campaigns/poster_chef_restaurant.png',
      desc: 'Elevating signature beverages, coffee extraction, and dining ambiance into cinematic moments.',
      descAr: 'تحويل المشروبات المميزة وطريقة تقديم الطعام والديكور الداخلي إلى مشاهد سينمائية تأثر المشاهد.'
    },
    {
      id: 'poster-5',
      title: 'IDEAS THAT WIN',
      titleAr: 'أفكار تفوز بقلب العميل',
      category: 'CREATIVE DIRECTION',
      categoryAr: 'إخراج إبداعي',
      img: '/assets/campaigns/poster_spotlight.png',
      desc: 'High-impact visual concepts tailored to capture attention instantly across social platforms.',
      descAr: 'أفكار بصرية حاسمة ومصممة خصيصاً لتجذب انتباه العميل وتزيد من التفاعل الحقيقي.'
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % posters.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + posters.length) % posters.length);
  };

  const handleDragEnd = (e, info) => {
    if (info.offset.x < -40) {
      handleNext();
    } else if (info.offset.x > 40) {
      handlePrev();
    }
  };

  return (
    <section id="manifesto" className="w-full py-20 sm:py-32 bg-[#030305] border-t border-white/10 relative overflow-hidden select-none">
      
      {/* Background Ambient Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[550px] sm:h-[750px] bg-white/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 space-y-12 sm:space-y-16 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6 text-left rtl:text-right">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase flex items-center gap-2">
              {t.tag || 'STUDIO MANIFESTO & VISUAL ART'}
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mt-2">
              {t.title || 'BRANDS ARE BUILT ON INTENTION'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            {t.desc || 'Art-directed campaign posters and visual concepts developed for modern brands.'}
          </p>
        </div>

        {/* Drag Hint Tag */}
        <div className="text-center">
          <span className="inline-block liquid-glass-pill px-4 py-1.5 text-[10px] sm:text-xs font-mono font-medium text-neutral-400 tracking-wider uppercase">
            ⇄ {t.dragHint || 'Drag or swipe cards to explore'}
          </span>
        </div>

        {/* 3D DRAG & DROP COVERFLOW CARD DECK CAROUSEL */}
        <div className="relative w-full h-[460px] sm:h-[540px] md:h-[620px] flex items-center justify-center perspective-[1200px]">
          {posters.map((poster, idx) => {
            const total = posters.length;
            // Calculate distance relative to active index considering wrapping
            let diff = idx - activeIndex;
            if (diff < -Math.floor(total / 2)) diff += total;
            if (diff > Math.floor(total / 2)) diff -= total;

            const isActive = diff === 0;
            const isLeft = diff === -1;
            const isRight = diff === 1;
            const isVisible = Math.abs(diff) <= 2;

            if (!isVisible) return null;

            // Transform styles based on relative offset
            let xOffset = 0;
            let scale = 1;
            let rotateY = 0;
            let zIndex = 10;
            let opacity = 0;

            if (isActive) {
              xOffset = 0;
              scale = 1;
              rotateY = 0;
              zIndex = 30;
              opacity = 1;
            } else if (isLeft) {
              xOffset = isAr ? 260 : -260; // Adjust position for RTL vs LTR if needed
              scale = 0.82;
              rotateY = isAr ? -18 : 18;
              zIndex = 20;
              opacity = 0.55;
            } else if (isRight) {
              xOffset = isAr ? -260 : 260;
              scale = 0.82;
              rotateY = isAr ? 18 : -18;
              zIndex = 20;
              opacity = 0.55;
            } else if (diff === -2) {
              xOffset = isAr ? 450 : -450;
              scale = 0.65;
              rotateY = isAr ? -30 : 30;
              zIndex = 10;
              opacity = 0.2;
            } else if (diff === 2) {
              xOffset = isAr ? -450 : 450;
              scale = 0.65;
              rotateY = isAr ? 30 : -30;
              zIndex = 10;
              opacity = 0.2;
            }

            const title = isAr ? poster.titleAr : poster.title;
            const category = isAr ? poster.categoryAr : poster.category;

            return (
              <motion.div
                key={poster.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                onClick={() => {
                  if (!isActive) {
                    setActiveIndex(idx);
                  } else {
                    setSelectedPoster(poster);
                  }
                }}
                initial={false}
                animate={{
                  x: xOffset,
                  scale: scale,
                  rotateY: rotateY,
                  opacity: opacity,
                  zIndex: zIndex
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26
                }}
                className={`absolute w-[260px] sm:w-[320px] md:w-[360px] h-[380px] sm:h-[460px] md:h-[520px] rounded-[24px] sm:rounded-[32px] overflow-hidden cursor-pointer shadow-2xl border transition-all duration-300 ${
                  isActive
                    ? 'border-white/30 bg-[#09090e] shadow-[0_20px_50px_rgba(0,0,0,0.9)] ring-1 ring-white/20'
                    : 'border-white/10 bg-neutral-950/80 hover:opacity-80'
                }`}
              >
                {/* Poster Image */}
                <img
                  src={poster.img}
                  alt={title}
                  draggable={false}
                  className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.05]"
                />

                {/* Glass Gradient Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent opacity-90 pointer-events-none" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="liquid-glass-pill px-3 py-1.5 flex items-center gap-1.5 border border-white/20 bg-black/60 backdrop-blur-md">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase">
                      {category}
                    </span>
                  </div>
                </div>

                {/* Expand Icon for Active Card */}
                {isActive && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:scale-110 transition-transform">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                )}

                {/* Bottom Content Area */}
                <div className="absolute bottom-5 left-5 right-5 z-10 space-y-1 text-left rtl:text-right pointer-events-none">
                  <h3 className="font-heading font-black text-lg sm:text-2xl text-white uppercase tracking-tight leading-snug drop-shadow-md">
                    {title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-neutral-400 font-light line-clamp-2">
                    {isAr ? poster.descAr : poster.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM NAVIGATION CONTROLS (Identical to uploaded reference image) */}
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-6 sm:gap-8">
            {/* Left Circular Arrow Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous Poster"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
            >
              <ChevronLeft className="w-6 h-6 rtl:rotate-180" />
            </button>

            {/* Pagination Dots / Active Slider Line */}
            <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              {posters.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-8 h-2.5 rounded-full bg-white shadow-md'
                      : 'w-2.5 h-2.5 rounded-full bg-white/20 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            {/* Right Circular Arrow Button */}
            <button
              onClick={handleNext}
              aria-label="Next Poster"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
            >
              <ChevronRight className="w-6 h-6 rtl:rotate-180" />
            </button>
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Poster Zoom */}
      <AnimatePresence>
        {selectedPoster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative max-w-4xl w-full max-h-[90vh] bg-[#09090d] border border-white/20 rounded-[28px] overflow-hidden p-6 flex flex-col md:flex-row items-center gap-6 shadow-2xl"
            >
              <button
                onClick={() => setSelectedPoster(null)}
                aria-label="Close Poster Lightbox"
                className="absolute top-4 right-4 z-20 liquid-glass-btn p-2.5 rounded-full text-white cursor-pointer hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-1/2 max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black p-2">
                <img
                  src={selectedPoster.img}
                  alt={isAr ? selectedPoster.titleAr : selectedPoster.title}
                  className="max-h-[66vh] w-auto object-contain rounded-xl shadow-2xl"
                />
              </div>

              <div className="w-full md:w-1/2 space-y-4 text-left rtl:text-right p-2">
                <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase block">
                  {isAr ? selectedPoster.categoryAr : selectedPoster.category}
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-4xl text-white uppercase tracking-tight leading-snug">
                  {isAr ? selectedPoster.titleAr : selectedPoster.title}
                </h3>
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  {isAr ? selectedPoster.descAr : selectedPoster.desc}
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSelectedPoster(null)}
                    className="liquid-glass-btn px-6 py-3 text-xs font-bold tracking-wider text-white uppercase rounded-xl cursor-pointer"
                  >
                    {isAr ? 'إغلاق المعاينة' : 'Close Preview'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
