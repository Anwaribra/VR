import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import CampaignsSection from './components/CampaignsSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';

import AboutSection from './components/AboutSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ContextualCursor from './components/ContextualCursor';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lang, setLang] = useState('en'); // 'en' | 'ar'

  // Update HTML document attributes & title dynamically for accessibility and SEO
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar'
      ? 'VR MEDIA — إخراج وتصوير سينمائي يبين فخامة البراند'
      : 'VR MEDIA — Visuals That Make Brands Stand Out';
  }, [lang]);

  const handleOpenContact = () => {
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleLang = () => {
    setLang(prev => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <div 
      className="min-h-screen bg-[#030305] text-white selection:bg-white selection:text-black relative transition-all duration-300 antialiased"
    >
      {/* Contextual Desktop Custom Cursor (Active ONLY over Thinker link in footer) */}
      <ContextualCursor />

      {/* Floating Liquid Glass Navigation Bar */}
      <Navbar 
        onOpenContact={handleOpenContact} 
        lang={lang} 
        onToggleLang={handleToggleLang} 
      />

      {/* 1. Fullscreen Visual Hero (UNTOUCHED) */}
      <Hero lang={lang} />

      {/* 2. SECTION 1: SELECTED WORK (Case Studies & Concepts) */}
      <PortfolioGrid lang={lang} onSelectProject={(project) => setSelectedProject(project)} />

      {/* 3. STUDIO MANIFESTO & VISUAL ART (3D Drag & Drop Card Deck Deck) */}
      <CampaignsSection lang={lang} />

      {/* 3. SECTION 2: WHAT WE MAKE (4 Clear Service Categories) */}
      <ServicesSection lang={lang} onOpenContact={handleOpenContact} />

      {/* 4. SECTION 3: HOW WE WORK (Practical 3-Step Process) */}
      <ProcessSection lang={lang} />



      {/* 6. BEHIND THE WORK / REELS (Short-Form Studies) */}
      <SocialSection lang={lang} />

      {/* 7. ABOUT VR MEDIA / FOUNDER (Abdallah Khaled) */}
      <AboutSection lang={lang} />

      {/* 8. CONTACT / START A PROJECT (Human Form & WhatsApp) */}
      <ContactSection lang={lang} />

      {/* Footer */}
      <Footer lang={lang} />

      {/* Spatial Case Study Expansion Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
          onSelectNext={(nextProject) => setSelectedProject(nextProject)}
        />
      )}
    </div>
  );
}
