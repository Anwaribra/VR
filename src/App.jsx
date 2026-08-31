import React, { useState } from 'react';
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

  const handleOpenContact = () => {
    const contactElem = document.querySelector('#contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white selection:bg-white selection:text-black relative">
      {/* Contextual Desktop Custom Cursor */}
      <ContextualCursor />

      {/* Floating Liquid Glass Navigation Bar */}
      <Navbar onOpenContact={handleOpenContact} />

      {/* Fullscreen Video Hero with Dual-Layer Mobile System */}
      <Hero />

      {/* Brand Statement / Editorial Intro */}
      <BrandIntro />

      {/* Signature 3D Layered Text Masking Feature */}
      <TextMasking />

      {/* Official Brand Campaigns & Animated GIF Showcase Section */}
      <CampaignsSection />

      {/* Selected Work Portfolio Grid with Spatial Expansion */}
      <PortfolioGrid onSelectProject={(project) => setSelectedProject(project)} />

      {/* Interactive Before/After Color Grade Slider */}
      <ColorGradeSlider />

      {/* Capabilities / Services */}
      <ServicesSection onOpenContact={handleOpenContact} />

      {/* Creative Workflow / How We Create */}
      <ProcessSection />

      {/* Studio & Founder Vision */}
      <AboutSection />

      {/* Social Feed Gallery ("From The Lens") */}
      <SocialSection />

      {/* Contact Container & Actions */}
      <ContactSection />

      {/* Minimal Footer */}
      <Footer />

      {/* Spatial Case Study Expansion Experience */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectNext={(nextProject) => setSelectedProject(nextProject)}
        />
      )}
    </div>
  );
}
