import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function PortfolioGrid({ onSelectProject }) {
  const [hoveredId, setHoveredId] = useState(null);

  const getCardSpan = (index) => {
    switch (index % 5) {
      case 0:
        return "md:col-span-8 aspect-[16/10]"; // Full feature
      case 1:
        return "md:col-span-4 aspect-[4/5]";  // Tall portrait
      case 2:
        return "md:col-span-4 aspect-[4/5]";  // Tall portrait
      case 3:
        return "md:col-span-4 aspect-square"; // Square
      case 4:
        return "md:col-span-4 aspect-[4/5]";  // Standard card
      default:
        return "md:col-span-6 aspect-video";
    }
  };

  return (
    <section id="work" className="w-full py-20 sm:py-28 md:py-40 px-4 sm:px-8 md:px-12 bg-[#030305]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-white/10 gap-4 sm:gap-6">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              [ PORTFOLIO SHOWCASE ]
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mt-2">
              SELECTED WORK
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-light text-neutral-400 max-w-md leading-relaxed">
            A curated editorial selection of photography, video clips, and creative media developed for modern cafés, products, and brands.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8">
          {PROJECTS.map((project, idx) => {
            const isHovered = hoveredId === project.id;
            const spanClass = getCardSpan(idx);

            return (
              <motion.div
                key={project.id}
                layoutId={`project-container-${project.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
                className={`relative ${spanClass}`}
              >
                <TiltCard className="w-full h-full">
                  <div
                    data-cursor="view"
                    onMouseEnter={() => setHoveredId(project.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectProject(project)}
                    className="relative w-full h-full group rounded-[22px] sm:rounded-[28px] overflow-hidden cursor-pointer bg-neutral-950 border border-white/10"
                  >
                    {/* Media Background */}
                    {project.mediaType === 'video' ? (
                      <video
                        src={project.heroMedia}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.88] group-hover:brightness-100"
                      />
                    ) : (
                      <img
                        src={project.heroMedia}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.88] group-hover:brightness-100"
                      />
                    )}

                    {/* Dark Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent md:opacity-80 transition-opacity duration-300 md:group-hover:opacity-95" />

                    {/* Top Corner Badge: Number */}
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10">
                      <div className="liquid-glass-pill px-3 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-mono font-bold tracking-widest text-white">
                        {project.num}
                      </div>
                    </div>

                    {/* Top Corner Action Indicator */}
                    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                      <div className="liquid-glass-pill p-2 sm:p-3 text-white">
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>
                    </div>

                    {/* Bottom Glass Metadata Overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 z-10 flex flex-col justify-end">
                      <div className="space-y-1.5 sm:space-y-2">
                        <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.25em] text-neutral-300 uppercase block">
                          {project.category} &bull; {project.year}
                        </span>
                        <h3 className="font-heading font-extrabold text-lg sm:text-2xl md:text-3xl text-white tracking-tight uppercase group-hover:text-white transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-neutral-300 font-light line-clamp-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 max-w-lg">
                          {project.shortDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
