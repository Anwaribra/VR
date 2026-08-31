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
  const category = lang === 'ar' && project.categoryAr ? project.categoryAr : project.category;
  const fullDesc = lang === 'ar' && project.fullDescAr ? project.fullDescAr : (project.fullDesc || project.shortDesc);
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
          className="relative w-full max-w-6xl min-h-screen sm:min-h-0 sm:max-h-[92vh] bg-[#08080c] border border-white/10 sm:rounded-[32px] overflow-y-auto flex flex-col shadow-2xl"
        >
          {/* Top Sticky Header */}
          <div className="sticky top-0 z-40 px-6 py-5 bg-[#08080c]/85 backdrop-blur-xl border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tracking-widest text-neutral-400">
                [{project.num}]
              </span>
              <span className="text-xs font-semibold tracking-widest text-white uppercase">
                {category}
              </span>
            </div>

            <button
              onClick={onClose}
              className="liquid-glass-btn p-2 rounded-full text-white/80 hover:text-white transition-colors"
              aria-label="Close project view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scroll Body */}
          <div className="p-6 pb-28 sm:p-10 space-y-12 text-left rtl:text-right">
            
            {/* Title & Metadata Header */}
            <div className="space-y-4 max-w-3xl">
              <span className="text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
                SELECTED CASE STUDY &bull; {project.year}
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase">
                {title}
              </h2>
              <p className="text-base sm:text-xl text-neutral-300 font-light leading-relaxed">
                {fullDesc}
              </p>

              {/* Direct Instagram Link Button */}
              {project.instagramUrl && (
                <div className="pt-2">
                  <a
                    href={project.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="open"
                    className="inline-flex items-center gap-2.5 liquid-glass-btn px-5 py-2.5 text-xs font-semibold tracking-wider text-white hover:border-white transition-colors group"
                  >
                    <InstagramIcon className="w-4 h-4 text-white" />
                    <span>{t.viewInstagram}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Main Featured Media Hero */}
            <div data-cursor="play" className="w-full rounded-2xl overflow-hidden bg-black/60 border border-white/10 aspect-video relative group">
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
              <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-heading font-bold text-lg text-white uppercase tracking-wider">
                    {lang === 'ar' ? 'لقطات وتسلسل الفيديو والمشاهد' : 'VISUAL SEQUENCE & SHOTS'}
                  </h3>
                  <span className="text-xs text-neutral-400 font-mono">
                    {project.gallery.length} SHOTS
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((item, idx) => {
                    const caption = lang === 'ar' && item.captionAr ? item.captionAr : item.caption;

                    return (
                      <div 
                        key={idx} 
                        data-cursor="view"
                        className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 ${
                          idx === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'
                        }`}
                      >
                        <img
                          src={item.url}
                          alt={caption || `Shot ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <p className="text-xs font-medium text-white tracking-wider uppercase">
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
              <div className="text-center sm:text-left rtl:sm:text-right">
                <p className="text-xs text-neutral-400 font-mono uppercase tracking-widest">{t.upNext}</p>
                <h4 className="font-heading font-bold text-xl text-white uppercase tracking-tight">
                  {nextTitle}
                </h4>
              </div>

              <button
                data-cursor="open"
                onClick={() => onSelectNext(nextProject)}
                className="liquid-glass-btn-primary px-8 py-4 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-3 group"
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
