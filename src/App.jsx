import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntro from './components/BrandIntro';
import TextMasking from './components/TextMasking';
import CampaignsSection from './components/CampaignsSection';
import PortfolioGrid from './components/PortfolioGrid';
import ColorGradeSlider from './components/ColorGradeSlider';
import ProjectModal from './components/ProjectModal';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import SocialSection from './components/SocialSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ContextualCursor from './components/ContextualCursor';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lang, setLang] = useState('en'); // 'en' | 'ar'

  // Update HTML document attributes dynamically for accessibility and SEO
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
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
      {/* Contextual Desktop Custom Cursor */}
      <ContextualCursor />

      {/* Floating Liquid Glass Navigation Bar with Language Switcher */}
      <Navbar 
        onOpenContact={handleOpenContact} 
        lang={lang} 
        onToggleLang={handleToggleLang} 
      />

      {/* Fullscreen Video Hero with Cinematic Scroll Scale */}
      <Hero lang={lang} />

      {/* Brand Statement / Editorial Intro */}
      <BrandIntro lang={lang} />

      {/* Signature 3D Layered Text Masking Feature */}
      <TextMasking lang={lang} />

      {/* Official Brand Campaigns & Animated GIF Showcase Section */}
      <CampaignsSection lang={lang} />

      {/* Selected Work Portfolio Grid with Spatial Expansion */}
      <PortfolioGrid lang={lang} onSelectProject={(project) => setSelectedProject(project)} />

      {/* Interactive Before/After Color Grade Slider */}
      <ColorGradeSlider lang={lang} />

      {/* Capabilities / Services */}
      <ServicesSection lang={lang} onOpenContact={handleOpenContact} />

      {/* Creative Workflow / How We Create */}
      <ProcessSection lang={lang} />

      {/* Studio & Founder Vision */}
      <AboutSection lang={lang} />

      {/* Social Feed Gallery ("From The Lens") */}
      <SocialSection lang={lang} />

      {/* Contact Container & Actions */}
      <ContactSection lang={lang} />

      {/* Minimal Footer */}
      <Footer lang={lang} />

      {/* Spatial Case Study Expansion Experience */}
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
