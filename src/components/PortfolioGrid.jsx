import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function PortfolioGrid({ onSelectProject, lang = 'en' }) {
  const [hoveredId, setHoveredId] = useState(null);
  const t = TRANSLATIONS[lang].portfolio;

  return (
    <section id="work" className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-12 bg-[#030305] scroll-mt-28">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header — compact */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 pb-4 border-b border-white/10 gap-3 sm:gap-4">
          <div className="space-y-1">
            <span className="text-[9px] sm:text-[10px] font-mono font-medium tracking-widest text-neutral-500 uppercase">
              [{t.tag}]
            </span>
            <h2 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-white tracking-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-[11px] sm:text-xs font-light text-neutral-400 max-w-sm leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* Projects Grid — compact 2-column responsive layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {PROJECTS.map((project, idx) => {
            const title = lang === 'ar' && project.titleAr ? project.titleAr : project.title;
            const metadata = lang === 'ar' && project.metadataAr ? project.metadataAr : project.metadata;
            const shortDesc = lang === 'ar' && project.shortDescAr ? project.shortDescAr : project.shortDesc;

            return (
              <motion.div
                key={project.id}
                layoutId={`project-container-${project.id}`}
                initial={{ opacity: 0.85, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[3/4]"
              >
                <div
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectProject(project)}
                  className="relative w-full h-full group rounded-2xl overflow-hidden cursor-pointer bg-neutral-950 border border-white/15 hover:border-white/35 transition-all duration-300 shadow-xl"
                >
                  {/* Media */}
                  {project.mediaType === 'video' ? (
                    <video
                      src={project.heroMedia}
                      autoPlay loop muted playsInline
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] filter brightness-[0.8] group-hover:brightness-100"
                    />
                  ) : (
                    <img
                      src={project.heroMedia}
                      alt={title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] filter brightness-[0.8] group-hover:brightness-100"
                    />
                  )}

                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                  {/* Top Pills */}
                  <div className="absolute top-3 inset-x-3 z-10 flex items-center justify-between gap-2">
                    <span className="liquid-glass-pill px-2 py-0.5 text-[8px] font-mono font-medium tracking-wider text-neutral-300">
                      {metadata}
                    </span>
                    <div className="liquid-glass-pill px-2 py-1 text-[8px] font-mono font-semibold tracking-wider text-white flex items-center gap-1 group-hover:bg-white group-hover:text-black transition-all">
                      <span>{t.viewProject}</span>
                      <ArrowUpRight className="w-2.5 h-2.5" />
                    </div>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 inset-x-0 p-4 z-10 flex flex-col justify-end space-y-1">
                    <h3 className="font-heading font-bold text-sm sm:text-base text-white tracking-tight">
                      {title}
                    </h3>
                    <p className="text-[10px] text-neutral-400 font-light line-clamp-2 max-w-xs leading-relaxed">
                      {shortDesc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
