import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './SocialIcons';
import { TRANSLATIONS } from '../data/translations';

export default function ContactSection({ lang = 'en' }) {
  const t = TRANSLATIONS[lang].contact;

  return (
    <section id="contact" className="w-full py-20 sm:py-32 md:py-44 px-4 sm:px-8 md:px-12 bg-[#030305] relative overflow-hidden">
      
      {/* Background Specular Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[700px] h-[400px] sm:h-[700px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Headline */}
        <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-16 space-y-4 sm:space-y-6">
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase inline-block">
            {t.tag}
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight uppercase leading-[1.08]">
            {t.line1}<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-300 to-neutral-400">
              {t.line2}
            </span><br />
            {t.line3}
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-neutral-400 font-light max-w-xl mx-auto px-2">
            {t.desc}
          </p>

          {/* Large CTA Button -> Redirects Directly to WhatsApp Chat */}
          <div className="pt-4 sm:pt-6 flex justify-center">
            <a
              href={STUDIO_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="open"
              className="liquid-glass-btn-primary px-8 py-4 sm:px-10 sm:py-5 rounded-full text-xs sm:text-sm font-bold tracking-widest uppercase flex items-center gap-3 shadow-2xl group w-full sm:w-auto justify-center"
            >
              <WhatsAppIcon className="w-5 h-5 text-black group-hover:text-white transition-colors" />
              <span>{t.cta}</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Liquid Glass Contact Container */}
        <div className="max-w-4xl mx-auto liquid-glass-card p-6 sm:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center">
            
            {/* Left Info Column */}
            <div className="space-y-5 sm:space-y-6">
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-400 uppercase">
                {t.channelsTag}
              </span>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white uppercase">
                VR MEDIA STUDIO
              </h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                Founded by {STUDIO_INFO.founder}. Dedicated to modern visual content production for cafés, products, and brand visual identities.
              </p>

              <div className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
                {/* Phone Call Number */}
                <a 
                  href={STUDIO_INFO.socials.phone}
                  className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 sm:p-2.5 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <span className="font-mono text-xs sm:text-sm tracking-wider font-bold">{STUDIO_INFO.socials.phoneDisplay}</span>
                </a>

                {/* WhatsApp Chat Number */}
                <a 
                  href={STUDIO_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 sm:p-2.5 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:text-black" />
                  </div>
                  <span className="font-mono text-xs sm:text-sm tracking-wider font-bold">{STUDIO_INFO.socials.whatsappDisplay}</span>
                </a>

                {/* Email Channel */}
                <a 
                  href={`mailto:${STUDIO_INFO.socials.email}`}
                  className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 sm:p-2.5 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs tracking-wider break-all">{STUDIO_INFO.socials.email}</span>
                </a>
              </div>
            </div>

            {/* Right Social Channels Grid */}
            <div className="space-y-3 sm:space-y-4 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-10">
              <span className="text-[10px] sm:text-xs font-mono tracking-widest text-neutral-400 uppercase block mb-1 sm:mb-2">
                {t.profilesTag}
              </span>

              <a
                href={STUDIO_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-white/20 bg-white/[0.05] hover:bg-white/15 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="text-xs font-bold tracking-wider text-white">{t.whatsappChat}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={STUDIO_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="text-xs font-bold tracking-wider text-white">INSTAGRAM</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href={STUDIO_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <FacebookIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  <span className="text-xs font-bold tracking-wider text-white">FACEBOOK</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
