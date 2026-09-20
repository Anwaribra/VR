import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, Grid, Layers, User, MessageCircle, Globe } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';

export default function Navbar({ onOpenContact, lang = 'en', onToggleLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('none');
  const [hoveredLink, setHoveredLink] = useState(null);
  const [activeSection, setActiveSection] = useState('work');

  const t = TRANSLATIONS[lang].nav;
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    const diff = latest - previous;

    setScrolled(latest > 40);

    if (Math.abs(diff) > 3) {
      setScrollDirection(diff > 0 ? 'down' : 'up');
    }
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'work', offset: 200 },
        { id: 'campaigns', offset: 200 },
        { id: 'services', offset: 200 },
        { id: 'about', offset: 200 },
        { id: 'contact', offset: 200 }
      ];

      for (const section of sections) {
        const elem = document.getElementById(section.id);
        if (elem) {
          const rect = elem.getBoundingClientRect();
          if (rect.top <= section.offset && rect.bottom >= 100) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.work, href: '#work', id: 'work' },
    { name: t.services, href: '#services', id: 'services' },
    { name: t.about, href: '#about', id: 'about' },
    { name: t.contact, href: '#contact', id: 'contact' },
  ];

  const mobileDockItems = [
    { name: t.work, href: '#work', id: 'work', icon: Grid },
    { name: t.services, href: '#services', id: 'services', icon: Layers },
    { name: t.about, href: '#about', id: 'about', icon: User },
    { name: t.chat, href: STUDIO_INFO.socials.whatsapp, id: 'chat', isExternal: true, icon: MessageCircle },
  ];

  const handleNavClick = (e, href, isExternal) => {
    if (isExternal) return;
    e.preventDefault();
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ================================================== */}
      {/* 1. TOP HEADER (DESKTOP: Full Navbar / MOBILE: Centered Logo + Lang Toggle) */}
      {/* ================================================== */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        {/* DESKTOP FULL NAVBAR (Dynamic Stretch & Compress on Scroll) */}
        <motion.div
          animate={{
            scale: scrolled ? (scrollDirection === 'down' ? 0.94 : 0.98) : 1,
            scaleY: scrollDirection === 'down' ? 0.94 : 1,
            scaleX: scrollDirection === 'up' ? 1.01 : 1,
            y: scrolled && scrollDirection === 'down' ? -2 : 0,
            backgroundColor: scrolled ? 'rgba(10, 10, 14, 0.92)' : 'rgba(12, 12, 16, 0.65)',
            paddingTop: scrolled ? '0.5rem' : '0.75rem',
            paddingBottom: scrolled ? '0.5rem' : '0.75rem',
            maxWidth: scrolled ? '56rem' : '64rem'
          }}
          transition={{ 
            type: 'spring', 
            stiffness: 260, 
            damping: 22,
            mass: 0.8
          }}
          className="pointer-events-auto liquid-glass-pill px-6 hidden md:flex items-center justify-between w-full shadow-[0_15px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-all"
        >
          {/* Left: Brand Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <motion.img 
              whileHover={{ scale: 1.1, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              src="/assets/brand/logo.png" 
              alt="VR MEDIA Logo" 
              className="h-7 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            />
            <span className="font-heading font-bold text-sm tracking-[0.2em] text-white border-l rtl:border-r rtl:border-l-0 border-white/20 pl-3 rtl:pr-3 rtl:pl-0">
              MEDIA
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isHovered = hoveredLink === link.name;
              const isActive = activeSection === link.id;

              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 1 }}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={(e) => handleNavClick(e, link.href, false)}
                  className={`relative text-xs font-semibold tracking-wider transition-colors duration-300 py-1 uppercase ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>

                  {(isHovered || isActive) && (
                    <motion.span
                      layoutId="nav-underline"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      exit={{ width: 0 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full ${
                        isActive ? 'bg-white' : 'bg-white/60'
                      }`}
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>

          {/* Right Action Buttons: Language Switcher + CTA */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Pure Monochrome White Language Switcher Pill */}
            <motion.button
              whileHover={{ scale: 1.08, y: -1 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={onToggleLang}
              aria-label={lang === 'ar' ? 'Switch to English language' : 'تغيير اللغة إلى العربية'}
              className="liquid-glass-pill px-3.5 py-1.5 text-xs font-mono font-bold tracking-wider text-white border border-white/25 hover:border-white flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-white"
            >
              <Globe className="w-3.5 h-3.5 text-white/80" />
              <span>{t.langToggle}</span>
            </motion.button>

            {/* CTA Button */}
            <motion.button
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={onOpenContact || ((e) => handleNavClick(e, '#contact', false))}
              aria-label={t.cta}
              className="liquid-glass-btn text-xs font-semibold px-4 py-2 flex items-center gap-2 tracking-wide group focus:outline-none focus:ring-2 focus:ring-white"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </motion.div>

        {/* MOBILE TOP BAR: CENTERED LOGO + LANGUAGE TOGGLE */}
        <div className="pointer-events-auto block md:hidden w-full max-w-sm relative">
          <motion.div
            animate={{
              scale: scrolled ? (scrollDirection === 'down' ? 0.95 : 0.98) : 1,
              backgroundColor: scrolled ? 'rgba(10, 10, 14, 0.92)' : 'rgba(0, 0, 0, 0)',
              borderColor: scrolled ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0)',
              boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.4)' : 'none'
            }}
            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
            className={`px-4 py-2 flex items-center justify-between transition-all duration-300 ${
              scrolled ? 'liquid-glass-pill border' : 'bg-transparent border-0 shadow-none'
            }`}
          >
            <a 
              href="#" 
              aria-label="VR MEDIA Home" 
              className={`flex items-center gap-2 transition-opacity duration-300 ${
                scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img 
                src="/assets/brand/logo.png" 
                alt="VR MEDIA Logo" 
                className="h-6 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              />
              <span className="font-heading font-black text-xs tracking-[0.2em] text-white uppercase">
                VR MEDIA
              </span>
            </a>

            {/* Mobile Language Switcher Pill */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onToggleLang}
              aria-label={lang === 'ar' ? 'Switch to English language' : 'تغيير اللغة إلى العربية'}
              className="liquid-glass-pill px-3 py-1 text-[11px] font-mono font-bold text-white border border-white/30 flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-white ml-auto rtl:ml-0 rtl:mr-auto"
            >
              <Globe className="w-3 h-3 text-white/80" />
              <span>{t.langToggle}</span>
            </motion.button>
          </motion.div>
        </div>
      </motion.header>

      {/* ================================================== */}
      {/* 2. MOBILE FLOATING LIQUID GLASS BOTTOM DOCK        */}
      {/* ================================================== */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ 
          y: scrollDirection === 'down' ? 10 : 0, 
          scale: scrollDirection === 'down' ? 0.96 : 1,
          opacity: 1 
        }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-[360px] pointer-events-auto block md:hidden"
      >
        <div className="liquid-glass-pill p-1.5 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-white/25 backdrop-blur-3xl bg-[#09090e]/90">
          {mobileDockItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.name}
                href={item.href}
                target={item.isExternal ? '_blank' : '_self'}
                rel={item.isExternal ? 'noopener noreferrer' : ''}
                onClick={(e) => handleNavClick(e, item.href, item.isExternal)}
                className={`relative flex flex-col items-center justify-center py-2 px-3 sm:px-4 rounded-full transition-all duration-300 flex-1 ${
                  isActive && !item.isExternal
                    ? 'text-white bg-white/20 border border-white/30 shadow-inner'
                    : item.isExternal
                    ? 'text-white bg-white/10 hover:bg-white/20'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-white' : ''}`} />
                <span className="text-[9px] font-mono font-bold tracking-widest uppercase">
                  {item.name}
                </span>

                {isActive && !item.isExternal && (
                  <motion.span
                    layoutId="mobile-dock-active"
                    className="absolute -bottom-1 w-1 h-1 rounded-full bg-white"
                  />
                )}
              </a>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}
