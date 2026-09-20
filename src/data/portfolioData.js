// VR MEDIA Portfolio & Service Catalog

export const STUDIO_INFO = {
  name: "VR MEDIA",
  tagline: "VISUALS THAT MAKE BRANDS STAND OUT.",
  founder: "Abdallah Khaled",
  founderAr: "عبد الله خالد",
  role: "Founder & Creative Director",
  roleAr: "المؤسس والمدير الإبداعي",
  description: "VR Media is an independent creative media studio based in Mansoura founded by Abdallah Khaled, creating atmosphere-led films, product photography, and visual campaigns for cafés, products, and modern brands.",
  descriptionAr: "استوديو إبداعي مستقل في المنصورة أسسه عبد الله خالد، بنصنع أفلام قصيرة، تصوير منتجات، وحملات بصريّة للكافيهات والبراندات.",
  socials: {
    instagram: "https://www.instagram.com/vr_media_eg",
    facebook: "https://www.facebook.com/profile.php?id=100083596813275",
    whatsapp: "https://wa.me/201515106187",
    phone: "tel:+201028560914",
    phoneDisplay: "010 2856 0914",
    whatsappDisplay: "+20 15 15106187",
    email: "contact@vrmediastudio.com"
  }
};

export const getPrefilledWhatsAppUrl = (lang = 'en', customMessage = '') => {
  const base = "https://wa.me/201515106187";
  const defaultText = lang === 'ar'
    ? "مرحبًا VR MEDIA، أود مناقشة مشروع تصوير/محتوى لبراند. نوع المشروع: … الموعد المتوقع: …"
    : "Hello VR MEDIA, I would like to discuss a visual project for my brand. Project type: ... Timeline: ...";
  
  const textToSend = customMessage || defaultText;
  return `${base}?text=${encodeURIComponent(textToSend)}`;
};

export const PROJECTS = [
  {
    id: "project-01",
    num: "01",
    title: "Kalli Restaurant & Café — Atmosphere Film",
    titleAr: "كالي كافيه ومطعم — فيلم الأجواء والمأكولات",
    projectType: "Brand Campaign",
    projectTypeAr: "حملة بصريّة",
    location: "Mansoura",
    locationAr: "المنصورة",
    year: "2026",
    metadata: "Brand Campaign · Mansoura · 2026",
    metadataAr: "حملة بصريّة · المنصورة · 2026",
    heroMedia: "/project/Kalli Restaurant & Café/reel_1.jpg",
    mediaType: "image",
    aspectRatio: "portrait",
    shortDesc: "An atmosphere-led film capturing signature beverages, dining ambiance, and fine details at Kalli Restaurant & Café (@kallicafe.eg).",
    shortDescAr: "فيلم يوثق أجواء كالي كافيه ومطعم بالمنصورة، وتفاصيل تقديم المشروبات المميزة والمأكولات والإضاءة الدافئة.",
    deliverables: "Atmosphere film · Instagram reels · Culinary stills",
    deliverablesAr: "فيلم أجواء · ريلز إنستجرام · صور مأكولات ومشروبات",
    caseStudy: {
      objective: "Highlight Kalli's unique dining ambiance, signature beverages, and culinary presentation for high social media engagement.",
      objectiveAr: "إبراز التناغم بين الأجواء الرايقة والتقديم المميز للمشروبات والأطباق في كالي كافيه ومطعم بالمنصورة (@kallicafe.eg).",
      service: "Food & Café Content",
      serviceAr: "محتوى الكافيهات والمطاعم",
      deliverables: "Atmosphere film, 9:16 Instagram Reels, High-contrast culinary stills",
      deliverablesAr: "فيلم قصير للأجواء، ريلز عمودية 9:16، وصور عالية التباين للمأكولات والمشروبات.",
      result: "Amplified local brand presence and viral social engagement across Mansoura.",
      resultAr: "رفع انتشار البراند وزيادة التفاعل والوصول المحلي في المنصورة."
    },
    gallery: [
      { url: "/project/Kalli Restaurant & Café/Pasted image (2).png", caption: "Latte Art & VR MEDIA Branding at Kalli", captionAr: "لاتيه آرت وبراندنج VR MEDIA في كالي" },
      { url: "/project/Kalli Restaurant & Café/reel_1.jpg", caption: "Blue Croissant Mojito — Signature Drink", captionAr: "بلو كرواسون موهيتو — المشروب المميز" },
      { url: "/project/Kalli Restaurant & Café/Pasted image.png", caption: "Kalli Branded Coffee Cup & Bokeh Lights", captionAr: "كوب كالي المميز وإضاءة البوكيه" },
      { url: "/project/Kalli Restaurant & Café/Pasted image (3).png", caption: "Kalli Interior — Lounge & Ambient Lighting", captionAr: "ديكور كالي الداخلي والإضاءة الدافئة" }
    ],
    instagramUrl: "https://www.instagram.com/reel/DcB4WGKBEMv/"
  },
  {
    id: "project-02",
    num: "02",
    title: "Arena Group For Supplies — Product Photography & Motion",
    titleAr: "مجموعة أرينا للتوريدات — تصوير المنتجات ومستلزمات الكافيهات والمطاعم",
    projectType: "Supplies & Product Motion",
    projectTypeAr: "مستلزمات الكافيهات والمطاعم",
    location: "Mansoura",
    locationAr: "المنصورة",
    year: "2026",
    metadata: "Supplies & Packaging · Mansoura · 2026",
    metadataAr: "توريدات ومستلزمات · المنصورة · 2026",
    heroMedia: "/project/Arena/hero.jpg",
    mediaType: "image",
    aspectRatio: "portrait",
    shortDesc: "Commercial product photography and motion for Arena Group For Supplies, capturing custom branded coffee cups, packaging, and café supplies.",
    shortDescAr: "تصوير منتجات سينمائي ومحتوى إعلاني لمجموعة أرينا للتوريدات بالمنصورة، يوثق تصنيع وطباعة الأكواب والتغليف ومستلزمات الكافيهات والمطاعم.",
    deliverables: "Product Photography · Commercial Reels · Packaging Stills",
    deliverablesAr: "تصوير منتجات · ريلز إعلانية · صور التغليف والأكواب",
    caseStudy: {
      objective: "Highlight Arena Group's custom printed packaging, coffee cups, and café supply craftsmanship for gastronomy clients in Mansoura.",
      objectiveAr: "إبراز جودة ودقة تصنيع وطباعة الأكواب والتغليف المخصص لشركة أرينا لتوريدات الكافيهات والمطاعم لزيادة العقود والمبيعات.",
      service: "Product Photography & Films",
      serviceAr: "تصوير المنتجات وتغطية التوريدات",
      deliverables: "Macro product photography, 9:16 Commercial Reels, High-contrast packaging stills",
      deliverablesAr: "تصوير منتجات ماكرو عالي الدقة، ريلز إعلانية للمنتجات، وصور عالية التباين للتغليف والأكواب.",
      result: "Positioned Arena Group as the premier supplier for modern gastronomy and café brands in Mansoura.",
      resultAr: "ترسيخ مجموعة أرينا كأكبر وأفخم مورّد لمستلزمات وطباعة الكافيهات والمطاعم بالمنصورة."
    },
    gallery: [
      { url: "/project/Arena/hero.jpg", caption: "Arena Group Custom Branded Supplies", captionAr: "هوية ومستلزمات مجموعة أرينا للتوريدات" },
      { url: "/project/Arena/gallery_1.jpg", caption: "Printed Coffee Cups & Craftsmanship", captionAr: "طباعة الأكواب الورقية وجودة التصنيع" },
      { url: "/project/Arena/gallery_2.jpg", caption: "Café Packaging & Supply Line", captionAr: "خط مستلزمات وتغليف المطاعم والكافيهات" },
      { url: "/project/Arena/gallery_3.jpg", caption: "Wood Accent & Product Stills", captionAr: "تصوير المنتجات وتفاصيل الخامات" },
      { url: "/project/Arena/gallery_4.jpg", caption: "Macro Lighting on Branded Packaging", captionAr: "توزيع إضاءة سينمائي على المنتجات والأكواب" },
      { url: "/project/Arena/gallery_5.jpg", caption: "Arena Supplies Collection View", captionAr: "مجموعة مستلزمات ومطبوعات أرينا للتوريدات" },
      { url: "/project/Arena/gallery_6.jpg", caption: "Commercial Product Motion & Edits", captionAr: "إخراج ومونتاج إعلاني لمستلزمات أرينا" }
    ],
    instagramUrl: "https://www.instagram.com/reel/DbDR0lgtEgd/"
  }
];

export const SERVICES = [
  {
    id: "service-01",
    num: "01",
    title: "Food & Café Content",
    titleAr: "محتوى الكافيهات والمطاعم",
    description: "Short films, stills, and social edits for cafés that want people to understand the mood before they visit.",
    descriptionAr: "فيديوهات قصيرة وصور للمطاعم والكافيهات اللي حابة تنقل أجواء المكان وملمس التفاصيل قبل ما الزبون يزوره.",
    deliverables: ["Atmosphere Reels", "Menu Photography", "Social Cutdowns", "Story Assets"],
    deliverablesAr: ["ريلز أجواء", "تصوير منيو", "كليبات قصيرة", "أصول ستوري"],
    previewImg: "/project/Kalli Restaurant & Café/Pasted image (2).png"
  },
  {
    id: "service-02",
    num: "02",
    title: "Product Films & Photography",
    titleAr: "تصوير المنتجات وفيديوهات العرض",
    description: "Macro product lighting and dynamic motion clips that highlight craftsmanship, materials, and form.",
    descriptionAr: "إضاءة منتجات عالية التباين ومقاطع حركة إعلانية تبرز تفاصيل التصنيع، الخامات، وفخامة المنتج.",
    deliverables: ["Commercial Reels", "Product Stills", "Shadow & Reflection Edits", "Social Ads"],
    deliverablesAr: ["ريلز إعلانية", "صور منتجات", "ظلال وانعكاسات", "إعلانات سوشيال"],
    previewImg: "/project/Kalli Restaurant & Café/Pasted image.png"
  },
  {
    id: "service-03",
    num: "03",
    title: "Brand Campaigns",
    titleAr: "حملات البراند والبصمة الإعلانية",
    description: "Art-directed campaign visuals and launch assets designed for digital platforms and social channels.",
    descriptionAr: "صناعة محتوى إعلاني موجه وفيديوهات إطلاق للبراندات مصممة للمنصات الرقمية لترك أثر حقيقي.",
    deliverables: ["Campaign Posters", "Editorial Motion", "Visual Identity Stills", "Launch Assets"],
    deliverablesAr: ["بوسترات حملات", "فيديو تحريري", "صور هوية", "أصول إطلاق"],
    previewImg: "/project/Kalli Restaurant & Café/reel_1.jpg"
  },
  {
    id: "service-04",
    num: "04",
    title: "Events & Launches",
    titleAr: "تغطية الفعاليات والافتتاحات",
    description: "Candid event videography and atmosphere captures that document brand launches and pop-up experiences.",
    descriptionAr: "توثيق سينمائي حقيقي لفعاليات وافتتاحات البراندات والـ Pop-Up بلمسة سريعة تنقل طاقة الحدث.",
    deliverables: ["Event Highlights", "Same-Day Social Clips", "Press Visual Package", "BTS Content"],
    deliverablesAr: ["ملخص الفعالية", "كليبات نفس اليوم", "باقة الصحافة", "محتوى الكواليس"],
    previewImg: "/project/Kalli Restaurant & Café/Pasted image (3).png"
  }
];

export const WORK_PROCESS = [
  {
    num: "01",
    title: "Brief & Direction",
    titleAr: "الهدف والرؤية البصرية",
    desc: "We start with the space, product, audience, and the feeling the brand needs to create. Then we build a moodboard and shot list around that.",
    descAr: "بنبدأ بدراسة المكان أو المنتج، والجمهور والمود المطلوب توصيله. وبعدها بنجهز الـ moodboard وقائمة المشاهد (shot list).",
    deliverables: ["Moodboard", "Shot list", "Production plan"],
    deliverablesAr: ["لوحة المود (Moodboard)", "قائمة المشاهد", "خطة الإنتاج"]
  },
  {
    num: "02",
    title: "Shoot Day",
    titleAr: "يوم التصوير الميداني",
    desc: "We work with the available light, the location, and the natural rhythm of the product or space instead of forcing everything into a formula.",
    descAr: "بنعتمد على الإضاءة الطبيعية والموجهة بدقة وطبيعة المكان أو المنتج، من غير ما نضغط الشغل في قالب جاهز ومكرر.",
    deliverables: ["On-location shoot", "Natural & ambient lighting setup", "Raw sequence previews"],
    deliverablesAr: ["تصوير ميداني", "توزيع إضاءة طبيعي ودافئ", "معاينة مشاهد أولية"]
  },
  {
    num: "03",
    title: "Edit & Delivery",
    titleAr: "المونتاج وتسليم الملفات",
    desc: "We select, edit, grade, and prepare the final assets for the platforms where they will actually be used.",
    descAr: "بنختار أفضل اللقطات، ونعمل المونتاج وتعديل الألوان، وتجهيز الملفات بالقياسات المناسبة للمنصات الرقمية.",
    deliverables: ["Color grade", "Final 4K edit", "Platform-optimized social exports"],
    deliverablesAr: ["تعديل وتصحيح الألوان", "مونتاج نهائي 4K", "تصدير مخصص للمنصات (9:16 / 16:9)"]
  }
];

export const REELS_DATA = [
  {
    id: "reel-01",
    title: "Kalli Café Ambiance & Drinks",
    titleAr: "كالي كافيه — أجواء ومشروبات",
    platform: "Instagram Reel",
    duration: "18 sec",
    contentType: "Ambiance & Culinary",
    contentTypeAr: "أجواء ومأكولات",
    desc: "Signature beverages and ambient dining lighting at Kalli Mansoura.",
    descAr: "توثيق بصرِي لتقديم المشروبات المميزة وإضاءة المكان الدافئة.",
    url: "https://www.instagram.com/reel/DcB4WGKBEMv/",
    thumb: "/project/Kalli Restaurant & Café/reel_1.jpg"
  },
  {
    id: "reel-02",
    title: "Arena Group — Café Supplies Motion",
    titleAr: "مجموعة أرينا — توريدات ومستلزمات الكافيهات",
    platform: "Instagram Reel",
    duration: "15 sec",
    contentType: "Supplies Motion",
    contentTypeAr: "تصوير حركي للتوريدات",
    desc: "Macro lighting setup and branded coffee cup craftsmanship.",
    descAr: "لقطات حركية تبرز طباعة ودقة تصنيع أكواب ومستلزمات أرينا.",
    url: "https://www.instagram.com/reel/DbDR0lgtEgd/",
    thumb: "/project/Arena/reel_arena_1.jpg"
  },
  {
    id: "reel-03",
    title: "Arena Packaging & Printed Cups",
    titleAr: "طباعة وتصنيع أكواب أرينا للمطاعم",
    platform: "Instagram Reel",
    duration: "24 sec",
    contentType: "Product Motion",
    contentTypeAr: "تصوير منتجات وتغليف",
    desc: "Fast-paced manufacturing and packaging motion highlights.",
    descAr: "تغطية حركية بحيوية عالية لأكواب وتغليف أرينا للمطاعم والكافيهات.",
    url: "https://www.instagram.com/reel/DZh0OMUNUnh/",
    thumb: "/project/Arena/reel_arena_2.jpg"
  },
  {
    id: "reel-04",
    title: "Product Macro Lighting & Detail",
    titleAr: "تصوير منتجات ماكرو ومستلزمات المطاعم",
    platform: "Instagram Reel",
    duration: "20 sec",
    contentType: "Commercial Motion",
    contentTypeAr: "فيديو إعلاني للمنتجات",
    desc: "Close-up cinematic focus on materials and custom prints.",
    descAr: "لقطات قريبة تبرز جودة الخامات والتصميم الخاص بالعملاء.",
    url: "https://www.instagram.com/reel/DYrWxJPt4ow/",
    thumb: "/project/Arena/reel_arena_3.jpg"
  },
  {
    id: "reel-05",
    title: "Arena Supplies Craftsmanship",
    titleAr: "دقة تصنيع خامات أرينا للتوريدات",
    platform: "Instagram Reel",
    duration: "16 sec",
    contentType: "Product Motion",
    contentTypeAr: "تصوير منتجات وتوريدات",
    desc: "Macro product lighting on café supplies and packaging.",
    descAr: "إيقاع سريع وتعديل ألوان سينمائي لمستلزمات أرينا بالمنصورة.",
    url: "https://www.instagram.com/reel/DX1zzl2o9QO/",
    thumb: "/project/Arena/reel_arena_4.jpg"
  },
  {
    id: "reel-06",
    title: "Arena Commercial Motion Study",
    titleAr: "إخراج ومونتاج سينمائي لمستلزمات أرينا",
    platform: "Instagram Reel",
    duration: "22 sec",
    contentType: "Editorial Motion",
    contentTypeAr: "إخراج تحريري سينمائي",
    desc: "Atmospheric study of café supply packaging and design.",
    descAr: "رؤية سينمائية لتغليف ومستلزمات مجموعة أرينا للتوريدات.",
    url: "https://www.instagram.com/reel/DcoKh7GoFUK/",
    thumb: "/project/Arena/reel_arena_5.jpg"
  }
];
