import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';

export default function SocialSection() {
  const scrollRef = useRef(null);

  const feedItems = [
    { id: 1, img: '/assets/portfolio/project_1.jpg', label: 'CAFÉ ESSENCE' },
    { id: 2, img: '/assets/portfolio/project_2.jpg', label: 'CULINARY ART' },
    { id: 3, img: '/assets/portfolio/project_3.jpg', label: 'PRODUCT MACRO' },
    { id: 4, img: '/assets/portfolio/project_4.jpg', label: 'BRAND STORY' },
    { id: 5, img: '/assets/portfolio/project_5.jpg', label: 'EVENT ATMOSPHERE' },
    { id: 6, img: '/assets/portfolio/project_6.jpg', label: 'CREATIVE REEL' },
  ];

  return (
    <section className="w-full py-24 bg-[#030305] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
            [ SOCIAL STREAM ]
          </span>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight uppercase mt-2">
            FROM THE LENS
          </h2>
        </div>

        <a
          href={STUDIO_INFO.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass-btn px-6 py-3 text-xs font-semibold tracking-wider flex items-center gap-2 self-start md:self-auto group"
        >
          <InstagramIcon className="w-4 h-4 text-white" />
          <span>FOLLOW @VRMEDIA</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 sm:px-12 pb-8 scrollbar-none snap-x snap-mandatory"
      >
        {feedItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex-none w-72 sm:w-80 aspect-[4/5] relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 group snap-center"
          >
            <img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
              <div className="liquid-glass-pill px-3 py-1.5 backdrop-blur-md">
                <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase">
                  {item.label}
                </span>
              </div>

              <div className="p-2 rounded-full bg-white/10 text-white backdrop-blur-md">
                <InstagramIcon className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
