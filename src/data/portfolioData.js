// VR MEDIA Portfolio & Service Catalog

export const STUDIO_INFO = {
  name: "VR MEDIA",
  tagline: "WE CREATE VISUALS THAT MAKE BRANDS STAND OUT.",
  founder: "Abdallah Khaled",
  description: "VR Media is a creative media studio founded by Abdallah Khaled, creating high-quality photography, cinematic video, and creative content for cafés, restaurants, products, modern brands, and events.",
  socials: {
    instagram: "https://www.instagram.com/vr_media_eg",
    facebook: "https://www.facebook.com/profile.php?id=100083596813275",
    whatsapp: "https://wa.me/201000000000",
    email: "contact@vrmediastudio.com"
  }
};

export const PROJECTS = [
  {
    id: "project-01",
    num: "01",
    title: "Kaili Restaurant & Café Visual Campaign",
    category: "CAFÉ & RESTAURANT",
    year: "2026",
    heroMedia: "/assets/portfolio/project_2.jpg",
    mediaType: "image",
    aspectRatio: "portrait",
    shortDesc: "Cinematic culinary photography, menu visual direction, and ambient café reel production for Kaili Restaurant & Café.",
    fullDesc: "An immersive visual campaign captured for Kaili Restaurant & Café, focusing on tactile textures, steam, artisanal espresso extraction, plating details, and ambient lighting designed for high-engagement social media.",
    gallery: [
      { url: "/assets/portfolio/project_2.jpg", caption: "Kaili Espresso & Steam Texture" },
      { url: "/assets/portfolio/project_1.jpg", caption: "Ambient Dining Atmosphere" },
      { url: "/assets/portfolio/project_4.jpg", caption: "Artisanal Plating & Presentation" }
    ],
    videoUrl: "/assets/hero_video.mp4",
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  },
  {
    id: "project-02",
    num: "02",
    title: "Cinematic Product Showcase",
    category: "PRODUCT CONTENT",
    year: "2026",
    heroMedia: "/assets/hero_video.mp4",
    mediaType: "video",
    aspectRatio: "full",
    shortDesc: "High-contrast macro product lighting and sleek motion videos designed to highlight detail and premium craft.",
    fullDesc: "Creating crisp, modern commercial video clips that showcase products in action. Combining dramatic shadows, reflections, and liquid glass aesthetics.",
    gallery: [
      { url: "/assets/portfolio/project_3.jpg", caption: "Macro Lighting Detail" },
      { url: "/assets/portfolio/project_5.jpg", caption: "Sleek Surface Reflection" }
    ],
    videoUrl: "/assets/hero_video.mp4",
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  },
  {
    id: "project-03",
    num: "03",
    title: "Dynamic Brand Launch & Event Coverage",
    category: "EVENT COVERAGE",
    year: "2026",
    heroMedia: "/assets/portfolio/project_3.jpg",
    mediaType: "image",
    aspectRatio: "landscape",
    shortDesc: "High-energy event videography and candid atmosphere captures that convey brand culture.",
    fullDesc: "Documenting brand launch events, pop-up cafés, and creative meetups with fluid camera movements and cinematic color grading.",
    gallery: [
      { url: "/assets/portfolio/project_3.jpg", caption: "Candid Moments & Energy" },
      { url: "/assets/portfolio/project_6.jpg", caption: "Keynote & Stage Highlights" }
    ],
    videoUrl: "/assets/hero_video.mp4",
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  },
  {
    id: "project-04",
    num: "04",
    title: "Modern Brand Identity Visuals",
    category: "BRAND CAMPAIGN",
    year: "2026",
    heroMedia: "/assets/portfolio/project_4.jpg",
    mediaType: "image",
    aspectRatio: "square",
    shortDesc: "Tailored visual assets for lifestyle brands, social media campaigns, and digital press kits.",
    fullDesc: "Crafting cohesive visual stories through art-directed photography and short-form video clips designed for maximum engagement.",
    gallery: [
      { url: "/assets/portfolio/project_4.jpg", caption: "Editorial Brand Setup" },
      { url: "/assets/portfolio/project_1.jpg", caption: "Color & Mood Palette" }
    ],
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  },
  {
    id: "project-05",
    num: "05",
    title: "Behind The Lens & Editorial Portraiture",
    category: "CREATIVE DIRECTION",
    year: "2026",
    heroMedia: "/assets/portfolio/project_5.jpg",
    mediaType: "image",
    aspectRatio: "portrait",
    shortDesc: "Dramatic lighting and mood-focused portraiture celebrating creators and founder visions.",
    fullDesc: "Intimate, high-contrast portraits capturing authentic creative expression and behind-the-scenes filmmaking processes.",
    gallery: [
      { url: "/assets/portfolio/project_5.jpg", caption: "Creator Focus" },
      { url: "/assets/portfolio/project_2.jpg", caption: "Studio Atmosphere" }
    ],
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  },
  {
    id: "project-06",
    num: "06",
    title: "Social Media Reel Formats",
    category: "SOCIAL CONTENT",
    year: "2026",
    heroMedia: "/assets/portfolio/project_6.jpg",
    mediaType: "image",
    aspectRatio: "landscape",
    shortDesc: "Fast-paced vertical and horizontal video sequences built specifically for mobile platforms.",
    fullDesc: "Optimized social media edits with dynamic pacing, rhythmic cuts, and bold color palettes tailored for Instagram Reels and TikTok.",
    gallery: [
      { url: "/assets/portfolio/project_6.jpg", caption: "Mobile Pacing & Edits" },
      { url: "/assets/portfolio/project_1.jpg", caption: "High Impact Visuals" }
    ],
    instagramUrl: "https://www.instagram.com/vr_media_eg"
  }
];

export const SERVICES = [
  {
    num: "01",
    title: "PHOTOGRAPHY",
    description: "High-contrast editorial, lifestyle, and architectural photography that defines your brand aesthetics.",
    previewImg: "/assets/portfolio/project_1.jpg"
  },
  {
    num: "02",
    title: "VIDEOGRAPHY",
    description: "Cinematic commercial video, 4K reel production, dynamic camera work, and high-end color grading.",
    previewImg: "/assets/portfolio/project_2.jpg"
  },
  {
    num: "03",
    title: "FOOD & CAFÉ CONTENT",
    description: "Sensory-rich food and beverage visuals crafted specifically for cafés, restaurants, and culinary concepts.",
    previewImg: "/assets/portfolio/project_3.jpg"
  },
  {
    num: "04",
    title: "PRODUCT CONTENT",
    description: "Precision macro photography and product motion videos engineered to highlight craftsmanship.",
    previewImg: "/assets/portfolio/project_4.jpg"
  },
  {
    num: "05",
    title: "EVENT COVERAGE",
    description: "Comprehensive event highlight reels, pop-up coverage, and real-time social stories.",
    previewImg: "/assets/portfolio/project_5.jpg"
  },
  {
    num: "06",
    title: "SOCIAL MEDIA CONTENT",
    description: "Turnkey visual assets, monthly reel packages, and creative storytelling tailored for digital channels.",
    previewImg: "/assets/portfolio/project_6.jpg"
  }
];

export const WORK_PROCESS = [
  {
    num: "01",
    title: "CONCEPT & ART DIRECTION",
    desc: "We define the visual tone, lighting mood, color palette, and shot list tailored to your brand identity."
  },
  {
    num: "02",
    title: "CINEMATIC SHOOTING",
    desc: "Production on location or studio using 4K cinema gear, precise lighting, and fluid camera movement."
  },
  {
    num: "03",
    title: "COLOR GRADE & FINISHING",
    desc: "Post-production color grading, rhythmic video editing, and optimization for web & social platforms."
  }
];
