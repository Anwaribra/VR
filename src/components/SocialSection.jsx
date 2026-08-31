import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';
import { TRANSLATIONS } from '../data/translations';

export default function SocialSection({ lang = 'en' }) {
  const t = TRANSLATIONS[lang].social;

  const socialReels = [
    {
      id: 'reel-1',
      title: 'Café Visual Atmosphere',
      img: '/assets/reels/reel_1.jpg',
      url: 'https://www.instagram.com/reel/DcB4WGKBEMv/'
    },
    {
      id: 'reel-2',
      title: 'Commercial Product Motion',
      img: '/assets/reels/reel_2.jpg',
      url: 'https://www.instagram.com/reel/DcoKh7GoFUK/'
    },
    {
      id: 'reel-3',
      title: 'Dynamic Event Launch',
      img: '/assets/reels/reel_3.jpg',
      url: 'https://www.instagram.com/reel/DbDR0lgtEgd/'
    },
    {
      id: 'reel-4',
      title: 'Brand Campaign Visuals',
      img: '/assets/reels/reel_4.jpg',
      url: 'https://www.instagram.com/reel/DZh0OMUNUnh/'
    },
    {
      id: 'reel-5',
      title: 'Creative Reel Edit',
      img: '/assets/reels/reel_5.jpg',
      url: 'https://www.instagram.com/reel/DYrWxJPt4ow/'
    },
    {
      id: 'reel-6',
      title: 'Editorial Fashion Motion',
      img: '/assets/reels/reel_6.jpg',
      url: 'https://www.instagram.com/reel/DX1zzl2o9QO/'
    }
  ];

  return (
    <section className="w-full py-20 sm:py-32 bg-[#030305] border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 px-4 sm:px-8 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <div>
            <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              {t.tag}
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight uppercase mt-2">
              {t.title}
            </h2>
          </div>

          <a
            href={STUDIO_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
            className="liquid-glass-btn px-6 py-3 text-xs font-bold tracking-wider text-white uppercase flex items-center gap-2.5 shrink-0 group"
          >
            <InstagramIcon className="w-4 h-4 text-white" />
            <span>{t.follow}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* 6 Instagram Reel Covers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {socialReels.map((reel, idx) => (
            <motion.a
              key={reel.id}
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="open"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative rounded-2xl overflow-hidden aspect-[9/16] bg-neutral-900 border border-white/10 shadow-xl cursor-pointer"
            >
              <img
                src={reel.img}
                alt={reel.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 filter brightness-[0.92] group-hover:brightness-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 right-3 z-10">
                <p className="text-[10px] font-mono font-bold tracking-wider text-white uppercase line-clamp-1">
                  {reel.title}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
