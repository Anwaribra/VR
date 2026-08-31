import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { InstagramIcon } from './SocialIcons';

export default function SocialSection() {
  const scrollRef = useRef(null);

  const feedItems = [
    { 
      id: 1, 
      img: '/assets/reels/reel_1.jpg', 
      label: 'SPECIALTY COFFEE REEL',
      url: 'https://www.instagram.com/reel/DcB4WGKBEMv/'
    },
    { 
      id: 2, 
      img: '/assets/reels/reel_2.jpg', 
      label: 'PRODUCT COMMERCIAL',
      url: 'https://www.instagram.com/reel/DcoKh7GoFUK/'
    },
    { 
      id: 3, 
      img: '/assets/reels/reel_3.jpg', 
      label: 'EVENT ATMOSPHERE',
      url: 'https://www.instagram.com/reel/DbDR0lgtEgd/'
    },
    { 
      id: 4, 
      img: '/assets/reels/reel_4.jpg', 
      label: 'BRAND CAMPAIGN',
      url: 'https://www.instagram.com/reel/DZh0OMUNUnh/'
    },
    { 
      id: 5, 
      img: '/assets/reels/reel_6.jpg', 
      label: 'EDITORIAL MOTION REEL',
      url: 'https://www.instagram.com/reel/DX1zzl2o9QO/'
    },
    { 
      id: 6, 
      img: '/assets/reels/reel_5.jpg', 
      label: 'CREATIVE REEL EDIT',
      url: 'https://www.instagram.com/reel/DYrWxJPt4ow/'
    },
  ];

  return (
    <section className="w-full py-24 bg-[#030305] border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
            [ REELS & SOCIAL STREAM ]
          </span>
          <h2 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight uppercase mt-2">
            FROM THE LENS
          </h2>
        </div>

        <a
          href={STUDIO_INFO.socials.instagram}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="open"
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
          <motion.a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="flex-none w-72 sm:w-80 aspect-[4/5] relative rounded-2xl overflow-hidden border border-white/10 bg-neutral-900 group snap-center cursor-pointer block"
          >
            <img
              src={item.img}
              alt={item.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
              <div className="liquid-glass-pill px-3 py-1.5 backdrop-blur-md flex items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold tracking-widest text-white uppercase">
                  {item.label}
                </span>
                <ArrowUpRight className="w-3 h-3 text-white/70 group-hover:text-white transition-colors" />
              </div>

              <div className="p-2 rounded-full bg-white/10 text-white backdrop-blur-md group-hover:bg-white group-hover:text-black transition-colors">
                <InstagramIcon className="w-3.5 h-3.5" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
