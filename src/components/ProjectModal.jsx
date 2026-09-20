import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';
import { TRANSLATIONS } from '../data/translations';

export default function ProjectModal({ project, onClose, onSelectNext, lang = 'en' }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;

  const t = TRANSLATIONS[lang].portfolio;

  const currentIndex = PROJECTS.findIndex(p => p.id === project.id);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const title = lang === 'ar' && project.titleAr ? project.titleAr : project.title;
  const metadata = lang === 'ar' && project.metadataAr ? project.metadataAr : project.metadata;
  const shortDesc = lang === 'ar' && project.shortDescAr ? project.shortDescAr : project.shortDesc;
  const nextTitle = lang === 'ar' && nextProject.titleAr ? nextProject.titleAr : nextProject.title;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-8 overflow-y-auto bg-black/95 backdrop-blur-3xl">
        
        {/* Spatial Expanded Modal Container */}
        <motion.div
          layoutId={`project-container-${project.id}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-5xl min-h-screen sm:min-h-0 sm:max-h-[92vh] bg-[#08080c] border border-white/15 sm:rounded-[32px] overflow-y-auto flex flex-col shadow-2xl"
        >
          {/* Top Sticky Header */}
          <div className="sticky top-0 z-40 px-6 py-4 bg-[#08080c]/90 backdrop-blur-xl border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-widest text-neutral-400">
                [{project.num}]
              </span>
              <span className="text-xs font-mono font-medium text-neutral-300">
                {metadata}
              </span>
            </div>

            <button
              onClick={onClose}
              className="liquid-glass-btn p-2 rounded-full text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Close project view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scroll Body */}
          <div className="p-6 pb-28 sm:p-10 space-y-10 text-left rtl:text-right">
            
            {/* Title & Metadata Header */}
            <div className="space-y-4 max-w-3xl">
              <h2 className="font-heading font-bold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
                {title}
              </h2>
              <p className="text-sm sm:text-lg text-neutral-300 font-light leading-relaxed">
                {shortDesc}
              </p>

              {/* Direct Instagram Link Button */}
              {project.instagramUrl && (
                <div className="pt-2">
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 liquid-glass-btn px-5 py-2.5 text-xs font-semibold tracking-wider text-white hover:border-white transition-colors group cursor-pointer"
                  >
                    <InstagramIcon className="w-4 h-4 text-white" />
                    <span>{t.viewInstagram}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Structured Case Study Breakdown */}
            {project.caseStudy && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block">
                    [{t.objectiveLabel}]
                  </span>
                  <p className="text-xs text-neutral-200 font-light leading-relaxed">
                    {lang === 'ar' ? project.caseStudy.objectiveAr : project.caseStudy.objective}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block">
                    [{t.serviceLabel}]
                  </span>
                  <p className="text-xs text-neutral-200 font-light leading-relaxed">
                    {lang === 'ar' ? project.caseStudy.serviceAr : project.caseStudy.service}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block">
                    [{t.deliverablesLabel}]
                  </span>
                  <p className="text-xs text-neutral-200 font-light leading-relaxed">
                    {lang === 'ar' ? project.caseStudy.deliverablesAr : project.caseStudy.deliverables}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-400 uppercase block">
                    [{t.resultLabel}]
                  </span>
                  <p className="text-xs text-neutral-200 font-light leading-relaxed">
                    {lang === 'ar' ? project.caseStudy.resultAr : project.caseStudy.result}
                  </p>
                </div>
              </div>
            )}

            {/* Main Featured Media Hero */}
            <div className="w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 aspect-video relative group shadow-2xl">
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={project.heroMedia}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Visual Sequence & Shots */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                    {lang === 'ar' ? 'لقطات وتفاصيل المشاهد' : 'Visual Sequence & Shots'}
                  </h3>
                  <span className="text-xs text-neutral-400 font-mono">
                    {project.gallery.length} Shots
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {project.gallery.map((item, idx) => {
                    const caption = lang === 'ar' && item.captionAr ? item.captionAr : item.caption;

                    return (
                      <div 
                        key={idx} 
                        className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 ${
                          idx === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'
                        }`}
                      >
                        <img
                          src={item.url}
                          alt={caption || `Shot ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                          <p className="text-xs font-medium text-white tracking-wide">
                            {caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Next Project Footer Button */}
            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-center sm:text-left rtl:sm:text-right space-y-1">
                <p className="text-xs text-neutral-400 font-mono">{t.upNext}</p>
                <h4 className="font-heading font-bold text-lg text-white">
                  {nextTitle}
                </h4>
              </div>

              <button
                onClick={() => onSelectNext(nextProject)}
                className="liquid-glass-btn-primary px-7 py-3.5 rounded-full text-xs font-bold tracking-wider flex items-center gap-3 group cursor-pointer"
              >
                <span>{t.nextProject}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
