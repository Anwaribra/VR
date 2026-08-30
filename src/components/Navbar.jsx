import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'CONTACT', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const elem = document.querySelector(href);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <motion.div
          animate={{
            scale: scrolled ? 0.98 : 1,
            backgroundColor: scrolled ? 'rgba(10, 10, 14, 0.85)' : 'rgba(12, 12, 16, 0.65)'
          }}
          transition={{ duration: 0.3 }}
          className="pointer-events-auto liquid-glass-pill px-5 sm:px-6 py-3 flex items-center justify-between w-full max-w-5xl shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
        >
          {/* Left: Brand Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <motion.img 
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              src="/assets/brand/logo.png" 
              alt="VR MEDIA Logo" 
              className="h-7 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            />
            <span className="font-heading font-bold text-sm tracking-[0.2em] text-white hidden sm:inline-block border-l border-white/20 pl-3">
              MEDIA
            </span>
          </a>

          {/* Desktop Nav Links with Smooth Underline Animation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isHovered = hoveredLink === link.name;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onMouseLeave={() => setHoveredLink(null)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="relative text-xs font-semibold tracking-wider text-neutral-300 hover:text-white transition-colors duration-300 py-1 uppercase"
                >
                  <span>{link.name}</span>

                  {/* Smooth Sliding Underline Animation */}
                  {isHovered && (
                    <motion.span
                      layoutId="nav-underline"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      exit={{ width: 0 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-0 h-[1.5px] bg-white rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Glass CTA Button */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenContact || ((e) => handleNavClick(e, '#contact'))}
              className="liquid-glass-btn text-xs font-semibold px-5 py-2.5 flex items-center gap-2 tracking-wide group"
            >
              <span>LET’S WORK TOGETHER</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={onOpenContact || ((e) => handleNavClick(e, '#contact'))}
              className="liquid-glass-btn text-[10px] font-semibold px-3 py-1.5 tracking-wider"
            >
              WORK TOGETHER
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-white transition-colors rounded-full focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile Glass Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl pt-28 px-6 pb-10 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-6 items-center text-center">
              <img 
                src="/assets/brand/logo.png" 
                alt="VR MEDIA Logo" 
                className="h-10 w-auto mb-4 filter drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]"
              />

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-heading text-2xl font-bold tracking-widest text-neutral-200 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-4 text-center">
              <button
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (onOpenContact) onOpenContact();
                  else handleNavClick(e, '#contact');
                }}
                className="liquid-glass-btn-primary py-4 px-6 rounded-full text-sm font-semibold tracking-wider flex items-center justify-center gap-2"
              >
                <span>LET’S WORK TOGETHER</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-xs text-neutral-500 font-light">
                FOUNDED BY {STUDIO_INFO.founder.toUpperCase()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
