
export const CONTACT_INFO = {
  phone: "0243680014",
  phoneDisplay: "024 368 0014",
  whatsapp: "233243680014", // International format without +
  email: "apluscleaningservices2023@gmail.com",
  address: "West Hills Mall, Red Top 1",
  workingHours: "Mon – Sat, 6:00am – 6:00pm",
  socials: {
    facebook: "https://facebook.com/A+ Cleaning Services Gh", // Placeholder link logic
    instagram: "https://instagram.com/aplus_cleaningservicesgh",
    tiktok: "https://tiktok.com/@Aplus Cleaning Solutions", // Placeholder link logic
  }
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Reviews", href: "/reviews" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    id: "post-construction",
    title: "Post Construction Cleaning",
    description: "Deep cleaning to remove dust, debris, and leftover materials after renovation or construction work.",
    slug: "post-construction-cleaning",
    image: "/images/services/post-construction/20250616_091852.webp",
    images: [
      "/images/services/post-construction/20250616_091852.webp",
      "/images/services/post-construction/20251108_073214.webp",
      "/images/services/post-construction/Screenshot_20260226-144359_Gallery.webp",
      "/images/services/post-construction/Screenshot_20260226_144602.webp"
    ]
  },
  {
    id: "office",
    title: "Office Cleaning",
    description: "Professional cleaning for workspaces to ensure a healthy and productive environment for your team.",
    slug: "office-cleaning",
    image: "/images/services/office/20260110_111030.webp",
    images: [
      "/images/services/office/20260110_111030.webp",
      "/images/services/office/20260110_164727.webp",
      "/images/services/office/Screenshot_20260226-145038_Gallery.webp",
      "/images/services/office/Screenshot_20260226-145115_Gallery.webp"
    ]
  },
  {
    id: "commercial",
    title: "Commercial Cleaning",
    description: "Comprehensive cleaning solutions for shops, malls, and commercial properties.",
    slug: "commercial-cleaning",
    image: "/images/services/commercial/20240903_101258.webp",
    images: [
      "/images/services/commercial/20240903_101258.webp",
      "/images/services/commercial/20240905_121544.webp",
      "/images/services/commercial/20240905_121748.webp",
      "/images/services/commercial/20251108_073214.webp",
      "/images/services/commercial/Screenshot_20260226_143455.webp",
      "/images/services/commercial/Screenshot_20260316_140313.webp"
    ]
  },
  {
    id: "fumigation",
    title: "Fumigation / Pest Control",
    description: "Safe and effective pest control services to keep your space bug-free and hygienic.",
    slug: "fumigation",
    image: "/images/services/fumigation/IMG-20260226-WA0016.webp",
    images: [
      "/images/services/fumigation/IMG-20260226-WA0016.webp",
      "/images/services/fumigation/Screenshot_20260316_141643.webp",
      "/images/services/fumigation/Screenshot_20260316_141812.webp"
    ]
  },
  {
    id: "residential",
    title: "Residential Cleaning & Organizing",
    description: "Complete home cleaning and organizing services, customized to your household needs.",
    slug: "residential-cleaning",
    image: "/images/services/residential/20230815_161234.webp",
    images: [
      "/images/services/residential/20230815_161234.webp",
      "/images/services/residential/20230815_161237.webp",
      "/images/services/residential/20230815_161256.webp",
      "/images/services/residential/20231110_222214.webp",
      "/images/services/residential/20231111_062308.webp",
      "/images/services/residential/20231119_162539.webp"
    ]
  }
];

export const REVIEWS = [
  {
    id: 1,
    author: "Portia Afful",
    rating: 5,
    text: "A+ Cleaning Services recently helped me with a cleaning project at my parents’ refurbished home, and I couldn’t be more impressed! Their attention to detail, dedication, and thoroughness were beyond my expectations. Every corner was spotless, and they went above and beyond to ensure everything was perfectly clean and organized.",
    platform: "Google"
  },
  {
    id: 2,
    author: "Deborah Ayim",
    rating: 5,
    text: "A+ Cleaning Services provided an impressively thorough cleaning, tackling even hard-to-reach areas. They are accommodating and handled issues promptly and tailored the cleaning to meet my specific needs. A+ is a top-tier choice for a thorough, professional, and reliable cleaning service.",
    platform: "Google"
  },
  {
    id: 3,
    author: "Giselle Ali",
    rating: 5,
    text: "Fantastic service at a great price. They are quick, polite and very gentle with your belongings.. i would recommend",
    platform: "Google"
  },
  {
    id: 4,
    author: "Calvis Okine",
    rating: 5,
    text: "They were professional and left everything spotless. Attention to detail was on point. I highly recommend!",
    platform: "Google"
  }
];

export const FAQS = [
  {
    question: "Do you do same-day cleaning?",
    answer: "Yes, we can often accommodate same-day requests depending on our schedule. Please call us directly to check availability."
  },
  {
    question: "How do you price your services?",
    answer: "Our pricing depends on the size of the space and the specific services required. We offer free quotes after a quick assessment or consultation."
  },
  {
    question: "Do you bring your own cleaning materials?",
    answer: "Yes, we come fully equipped with all necessary professional cleaning supplies and equipment."
  },
  {
    question: "Which areas do you operate in?",
    answer: "We primarily serve Accra and surrounding areas, including West Hills, Weija, Kasoa, and beyond."
  },
  {
    question: "How do I book?",
    answer: "You can book by calling us, sending a WhatsApp message, or using the contact details on this website."
  }
];

export const GALLERY_ITEMS = [
  // Residential (8 images)
  { id: 1, src: "/images/gallery/20231111_062308.webp", category: "Residential", alt: "Residential Cleaning" },
  { id: 2, src: "/images/gallery/20231119_162539.webp", category: "Residential", alt: "Residential Organizing" },
  { id: 3, src: "/images/gallery/20231119_164327.webp", category: "Residential", alt: "Home Deep Clean" },
  { id: 4, src: "/images/services/residential/20230815_161234.webp", category: "Residential", alt: "Kitchen Deep Clean" },
  { id: 5, src: "/images/services/residential/20230815_161237.webp", category: "Residential", alt: "Floor Scrubbing" },
  { id: 6, src: "/images/services/residential/20230815_161256.webp", category: "Residential", alt: "Bedroom Detailing" },
  { id: 7, src: "/images/services/residential/20231119_163542.webp", category: "Residential", alt: "Cabinet Sanitization" },
  { id: 8, src: "/images/services/residential/20240912_183627.webp", category: "Residential", alt: "Eco-friendly Organising" },

  // Office (5 images)
  { id: 9, src: "/images/gallery/20260316_084246.webp", category: "Office", alt: "Office Space Sanitization" },
  { id: 10, src: "/images/services/office/20260110_111030.webp", category: "Office", alt: "Corporate Office Vacuuming" },
  { id: 11, src: "/images/services/office/20260110_164727.webp", category: "Office", alt: "Workstation Desk Cleaning" },
  { id: 12, src: "/images/services/office/Screenshot_20260226-145038_Gallery.webp", category: "Office", alt: "Office Glass Window Clean" },
  { id: 13, src: "/images/services/office/Screenshot_20260226-145115_Gallery.webp", category: "Office", alt: "Conference Room Detailing" },

  // Commercial (7 images)
  { id: 14, src: "/images/services/commercial/20240903_101258.webp", category: "Commercial", alt: "Commercial Floor Mopping" },
  { id: 15, src: "/images/services/commercial/20240905_121544.webp", category: "Commercial", alt: "Retail Store Floor Scrubbing" },
  { id: 16, src: "/images/services/commercial/20240905_121748.webp", category: "Commercial", alt: "Mall Lobby Washup" },
  { id: 17, src: "/images/services/commercial/Screenshot_20260226_143455.webp", category: "Commercial", alt: "Supermarket Clean" },
  { id: 18, src: "/images/services/commercial/Screenshot_20260316_140313.webp", category: "Commercial", alt: "Commercial Aisle Meticulous Dusting" },
  { id: 19, src: "/images/services/commercial/Screenshot_20260316_140351.webp", category: "Commercial", alt: "Store Display Polishing" },
  { id: 20, src: "/images/services/commercial/Screenshot_20260316_140532.webp", category: "Commercial", alt: "Commercial Storefront Glass Wash" },

  // Construction (5 images)
  { id: 21, src: "/images/gallery/20260310_113004.webp", category: "Construction", alt: "Post Construction Cleanup" },
  { id: 22, src: "/images/gallery/20260316_132646.webp", category: "Construction", alt: "After Renovation Dusting" },
  { id: 23, src: "/images/services/post-construction/20250616_091852.webp", category: "Construction", alt: "Newly Built Home Polish" },
  { id: 24, src: "/images/services/post-construction/20251108_073214.webp", category: "Construction", alt: "Site Debris Cleaning" },
  { id: 25, src: "/images/services/post-construction/Screenshot_20260226-144359_Gallery.webp", category: "Construction", alt: "Paint Spill Scrapers & Washing" },

  // Fumigation (3 images)
  { id: 26, src: "/images/services/fumigation/IMG-20260226-WA0016.webp", category: "Fumigation", alt: "Pest Fumigation Treatment" },
  { id: 27, src: "/images/services/fumigation/Screenshot_20260316_141643.webp", category: "Fumigation", alt: "Eco-friendly Disinfection" },
  { id: 28, src: "/images/services/fumigation/Screenshot_20260316_141812.webp", category: "Fumigation", alt: "Office Pest Spraying" },
];

export const TEAM_MEMBERS = [
  { id: 1, name: "Our Dedicated Staff", role: "Cleaning Specialists", src: "/images/team/20230902_072407.webp" },
  { id: 2, name: "Team Training Sessions", role: "Vetted Supervision", src: "/images/team/20231118_091734.webp" },
  { id: 3, name: "Professional Team at Work", role: "Attention to Detail", src: "/images/team/20231226_091035.webp" },
  { id: 4, name: "Equipped and Ready", role: "Eco-friendly Service", src: "/images/team/20250510_063222.webp" },
];
