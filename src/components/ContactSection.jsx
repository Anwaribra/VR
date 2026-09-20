import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, Send, CheckCircle2 } from 'lucide-react';
import { STUDIO_INFO, getPrefilledWhatsAppUrl } from '../data/portfolioData';
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './SocialIcons';
import { TRANSLATIONS } from '../data/translations';

export default function ContactSection({ lang = 'en' }) {
  const t = TRANSLATIONS[lang].contact;

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    need: lang === 'ar' ? 'محتوى كافيهات ومطاعم' : 'Food & Café Content',
    timeline: '',
    details: ''
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const customMsg = lang === 'ar'
      ? `مرحبًا VR MEDIA، أنا ${formData.name || 'عميل'} من ${formData.brand || 'مشروع جديد'}.\nالخدمة المطلوبة: ${formData.need}.\nالموعد المتوقع: ${formData.timeline || 'غير محدد'}.\nالتفاصيل: ${formData.details || 'مناقشة الأفكار'}`
      : `Hello VR MEDIA, I'm ${formData.name || 'a client'} from ${formData.brand || 'a new project'}.\nNeed: ${formData.need}.\nPreferred timeline: ${formData.timeline || 'Flexible'}.\nDetails: ${formData.details || 'discuss ideas'}`;

    const url = getPrefilledWhatsAppUrl(lang, customMsg);
    window.open(url, '_blank');
  };

  const primaryWhatsAppUrl = getPrefilledWhatsAppUrl(lang);

  return (
    <section id="contact" className="w-full py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10 relative overflow-hidden scroll-mt-28">
      
      {/* Background Specular Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] bg-white/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        
        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] sm:text-xs font-mono font-medium tracking-widest text-neutral-400 uppercase inline-block">
            [{t.tag}]
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl md:text-6xl text-white tracking-tight">
            {t.title}
          </h2>
          <p className="text-xs sm:text-base text-neutral-300 font-light leading-relaxed max-w-xl mx-auto">
            {t.subline}
          </p>

          {/* Primary WhatsApp Action Button */}
          <div className="pt-4 flex justify-center">
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.primaryCta}
              className="liquid-glass-btn-primary px-8 py-4 rounded-full text-xs sm:text-sm font-bold tracking-wider flex items-center gap-3 shadow-2xl group w-full sm:w-auto justify-center cursor-pointer"
            >
              <WhatsAppIcon className="w-5 h-5 text-black group-hover:text-white transition-colors" />
              <span>{t.primaryCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Liquid Glass Contact Container + Form */}
        <div className="max-w-5xl mx-auto liquid-glass-card p-6 sm:p-10 space-y-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
            
            {/* Left Column: Direct Channels & Studio Information */}
            <div className="lg:col-span-5 space-y-6 text-left rtl:text-right">
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-neutral-400 uppercase">
                  [{t.channelsTag}]
                </span>
                <h3 className="font-heading font-bold text-xl text-white">
                  VR MEDIA STUDIO
                </h3>
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  Founded by {STUDIO_INFO.founder}. Independent creative media studio producing atmosphere-led content for cafés, products, and brands.
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {/* Direct WhatsApp */}
                <a 
                  href={primaryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${STUDIO_INFO.socials.whatsappDisplay}`}
                  className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <WhatsAppIcon className="w-4 h-4 text-white group-hover:text-black" />
                  </div>
                  <span className="font-mono text-xs tracking-wider font-semibold">{STUDIO_INFO.socials.whatsappDisplay}</span>
                </a>

                {/* Phone Call */}
                <a 
                  href={STUDIO_INFO.socials.phone}
                  aria-label={`Call ${STUDIO_INFO.socials.phoneDisplay}`}
                  className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs tracking-wider font-semibold">{STUDIO_INFO.socials.phoneDisplay}</span>
                </a>

                {/* Email */}
                <a 
                  href={`mailto:${STUDIO_INFO.socials.email}`}
                  aria-label={`Email ${STUDIO_INFO.socials.email}`}
                  className="flex items-center gap-3 text-xs text-neutral-300 hover:text-white transition-colors group"
                >
                  <div className="p-2 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-xs tracking-wider break-all">{STUDIO_INFO.socials.email}</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                  Official Channels:
                </span>

                <div className="flex gap-3">
                  <a
                    href={STUDIO_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/10 text-white transition-colors flex items-center gap-2 text-xs font-mono"
                  >
                    <InstagramIcon className="w-4 h-4 text-white" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href={STUDIO_INFO.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/10 text-white transition-colors flex items-center gap-2 text-xs font-mono"
                  >
                    <FacebookIcon className="w-4 h-4 text-white" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Simple Form with Visible Labels */}
            <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l rtl:lg:border-l-0 rtl:lg:border-r border-white/10 pt-8 lg:pt-0 lg:pl-8 rtl:lg:pl-0 rtl:lg:pr-8 space-y-5 text-left rtl:text-right">
              <div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  {t.formTitle}
                </h3>
                <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                  {t.formDesc}
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Field 1: Your Name (Visible Label) */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-mono text-neutral-200 font-medium block">
                      {t.nameLabel} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder={lang === 'ar' ? 'أدخل اسمك' : 'Your name'}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    />
                  </div>

                  {/* Field 2: Brand Name (Visible Label) */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-brand" className="text-xs font-mono text-neutral-200 font-medium block">
                      {t.brandLabel} *
                    </label>
                    <input
                      id="contact-brand"
                      type="text"
                      required
                      placeholder={lang === 'ar' ? 'اسم البراند أو الكافيه' : 'Brand name'}
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    />
                  </div>
                </div>

                {/* Field 3: What Do You Need? (Visible Label) */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-need" className="text-xs font-mono text-neutral-200 font-medium block">
                    {t.needLabel} *
                  </label>
                  <select
                    id="contact-need"
                    value={formData.need}
                    onChange={(e) => setFormData({ ...formData, need: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#08080d] border border-white/15 text-xs text-white focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  >
                    <option value={lang === 'ar' ? 'محتوى كافيهات ومطاعم' : 'Food & Café Content'}>
                      {lang === 'ar' ? 'محتوى كافيهات ومطاعم (Food & Café Content)' : 'Food & Café Content'}
                    </option>
                    <option value={lang === 'ar' ? 'تصوير منتجات وفيديوهات' : 'Product Films & Photography'}>
                      {lang === 'ar' ? 'تصوير منتجات وفيديوهات (Product Films & Photography)' : 'Product Films & Photography'}
                    </option>
                    <option value={lang === 'ar' ? 'حملات براند وإطلاق' : 'Brand Campaigns'}>
                      {lang === 'ar' ? 'حملات براند وإطلاق (Brand Campaigns)' : 'Brand Campaigns'}
                    </option>
                    <option value={lang === 'ar' ? 'تغطية افتتاحات وفعاليات' : 'Events & Launches'}>
                      {lang === 'ar' ? 'تغطية افتتاحات وفعاليات (Events & Launches)' : 'Events & Launches'}
                    </option>
                  </select>
                </div>

                {/* Field 4: Preferred Timeline (Visible Label) */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-timeline" className="text-xs font-mono text-neutral-200 font-medium block">
                    {t.timelineLabel}
                  </label>
                  <input
                    id="contact-timeline"
                    type="text"
                    placeholder={t.timelinePlaceholder}
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>

                {/* Field 5: Project Details or Reference Links (Visible Label) */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-details" className="text-xs font-mono text-neutral-200 font-medium block">
                    {t.detailsLabel}
                  </label>
                  <textarea
                    id="contact-details"
                    rows={3}
                    placeholder={t.detailsPlaceholder}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all resize-none"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  aria-label={t.sendBtn}
                  className="w-full liquid-glass-btn-primary py-3.5 rounded-xl text-xs font-bold tracking-wider flex items-center justify-center gap-2.5 shadow-xl group cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-black group-hover:text-white transition-colors" />
                  <span>{t.sendBtn}</span>
                  <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
