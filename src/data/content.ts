import { ServiceItem, PortfolioItem } from '../types';

export const BRAND = {
  name: "Glam_by_anjum",
  tagline: "Enhancing Your Natural Beauty, One Flawless Look at a Time.",
  heroHeadline: "THE ART OF TIMELESS BEAUTY.",
  heroSupporting: "Where elegance meets artistry. Discover personalised bridal, HD, side, and party makeup designed to enhance your natural beauty.",
  subtitle: "Professional bridal, HD and occasion makeup services in Jamnagar, Gujarat.",
  philosophy: "My makeup philosophy is centred on flawless, luminous skin, softly defined eyes, and neutral lips. Every look is designed to enhance your natural features rather than mask them.",
  phone: "+91 6351106634",
  phoneFormatted: "+91 63511 06634",
  phoneRaw: "916351106634",
  instagram: "glam._by._anjum",
  instagramUrl: "https://www.instagram.com/glam._by._anjum/",
  locationCity: "Jamnagar",
  locationState: "Gujarat, India",
  locationOverview: "Home Studio & On-Location Styling Across Jamnagar & Gujarat",
  defaultWhatsAppMessage: "Hello Anjum! I found your website and would like to enquire about your makeup services. Please share your availability.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "bridal",
    title: "01. BRIDAL MAKEUP",
    category: "bridal",
    description: "Elegant, personalised bridal makeup designed to create a flawless, radiant, and timeless bridal appearance.",
    inclusions: [
      "Personalised consultation & skin prep",
      "Long-wear HD radiant foundation & flawless base",
      "Softly defined eyes with champagne shimmer & custom lashes",
      "High-definition contouring and natural blush blending",
      "Dupatta draping, veil placement & jewelry setting"
    ],
    recommendedFor: "Indian Wedding, Nikah, Pheras, Reception",
    tag: "Signature",
    ctaLabel: "Enquire Price for This Service"
  },
  {
    id: "hd-makeup",
    title: "02. HIGH DEFINITION (HD) MAKEUP",
    category: "events",
    description: "Precision-focused makeup designed to deliver a refined, smooth, and beautifully balanced finish, particularly suited to photography and special occasions.",
    inclusions: [
      "Micro-fine HD powders and silicone-based fluid foundations",
      "Seamless blending with professional beauty tools",
      "Zero flashback under professional flash photography",
      "Airy, featherlight feel on the skin"
    ],
    recommendedFor: "Pre-wedding Shoots, Reception Portraits, Stage Lighting",
    tag: "Camera Ready",
    ctaLabel: "Enquire Price for This Service"
  },
  {
    id: "side-makeup",
    title: "03. SIDE MAKEUP",
    category: "bridal",
    description: "Beautiful makeup styling for wedding functions and special occasions, complementing the overall event look.",
    inclusions: [
      "Skin priming and luminous medium-to-full coverage",
      "Elegant soft eye makeup with eyeliner and mascara",
      "Subtle highlight, rosy cheek tint, and neutral lip color",
      "Hair setting and quick dupatta pin-up assistance"
    ],
    recommendedFor: "Bridesmaids, Sister of Bride/Groom, Mother of Bride/Groom",
    tag: "Popular",
    ctaLabel: "Enquire Price for This Service"
  },
  {
    id: "party-makeup",
    title: "04. PARTY MAKEUP",
    category: "events",
    description: "Professional makeup for celebrations, parties, and special occasions, tailored to individual preferences.",
    inclusions: [
      "Hydrating base prep for all-night freshness",
      "Custom eye look (classic smokey, bronze glow, or halo eyes)",
      "Sculpted cheekbones and soft dewy finish",
      "Transfer-resistant lip color"
    ],
    recommendedFor: "Sangeet, Cocktail Evenings, Engagements, Anniversaries",
    tag: "Occasion",
    ctaLabel: "Enquire Price for This Service"
  }
];

// Exactly 9 dedicated image display slots for Gallery 01 — Bridal Makeup
export const BRIDAL_PORTFOLIO: PortfolioItem[] = Array.from({ length: 9 }).map((_, index) => ({
  id: `bridal-slot-${index + 1}`,
  title: [
    "Royal Gujarati Bridal Look",
    "Contemporary Minimalist Bride",
    "Classic Red & Gold Pheras",
    "Reception Luminous Glamour",
    "Traditional Silk & Kundan Bride",
    "Soft-Pink Garden Wedding Look",
    "Regal Velvet & Polki Ensemble",
    "Sunrise Ceremony Glow",
    "Signature Heirloom Bride"
  ][index],
  category: "bridal",
  categoryLabel: "Gallery 01 — Bridal Makeup",
  subtitle: "Luminous HD Base · Soft Kohl Eyes · Neutral Warm Lip",
  description: "A bespoke bridal look meticulously tailored around your unique face structure, wedding attire, jewelry, and ceremony lighting for lasting radiance.",
  aspectRatio: "aspect-[4/5]",
  tags: ["Bridal", "HD Glow", "Jamnagar"]
}));

// Exactly 9 dedicated image display slots for Gallery 02 — Bridal Insider / Side Makeup
export const INSIDER_PORTFOLIO: PortfolioItem[] = Array.from({ length: 9 }).map((_, index) => ({
  id: `insider-slot-${index + 1}`,
  title: [
    "Bridesmaid Soft-Glam Elegance",
    "Sister of the Bride Celebration Look",
    "Sangeet Evening Dewy Radiance",
    "Cocktail Party Shimmer",
    "Family Reception Sophistication",
    "Engagement Pastel Glow",
    "Mehendi Function Fresh Tint",
    "Festive Gathering Grace",
    "Special Occasion Finish"
  ][index],
  category: "side",
  categoryLabel: "Gallery 02 — Bridal Insider / Side Makeup",
  subtitle: "Fresh Cheek Tint · Defined Eyes · Breathable Finish",
  description: "Sophisticated and glowing makeup for close wedding guests, bridesmaids, and family members to look coordinated and picture-perfect.",
  aspectRatio: "aspect-[4/5]",
  tags: ["Bridal Insider", "Side Makeup", "Jamnagar"]
}));

export const PHILOSOPHY_PILLARS = [
  {
    title: "Skin-First Artistry",
    subtitle: "Luminous, Never Cakey",
    description: "True luxury makeup begins with thorough skincare preparation. Every application starts with deep hydration and customized primers so foundation melts into the skin like silk."
  },
  {
    title: "Defined Eyes & Neutral Lips",
    subtitle: "Timeless Balance",
    description: "Softly smudged kohl, warm champagne washes, and neutral nude-rose lip shades ensure your photos remain timeless ten and twenty years from now."
  },
  {
    title: "Strict Hygiene Protocol",
    subtitle: "Sanitized & Safe",
    description: "Brushes and beauty sponges are sterilized after every single client. Mascara wands and lip applicators are handled with disposable tools to ensure medical-grade sanitation."
  },
  {
    title: "Bespoke Consultation",
    subtitle: "Tailored to You",
    description: "No cookie-cutter looks. Anjum takes time to study your facial contours, undertones, outfit embroidery, and jewelry before picking up a brush."
  }
];

export const STUDIO_FEATURES = [
  {
    title: "Jamnagar Home Studio",
    subtitle: "Private & Peaceful Sanctuary",
    description: "Located in Jamnagar, our home studio offers a relaxed, unhurried atmosphere with flattering ring-lighting, comfortable styling chairs, and full climate control.",
    highlights: ["Quiet, personalized one-on-one attention", "Ideal for trials, skincare treatments, & pre-bridal care", "Complimentary warm tea & bridal comfort setup", "Address shared upon booking confirmation"]
  },
  {
    title: "On-Location Makeup Services",
    subtitle: "Styling at Your Venue or Home",
    description: "Prefer getting ready in the comfort of your suite? Anjum travels across Jamnagar city, banquet halls, hotels, and surrounding regions in Gujarat with a full portable professional kit.",
    highlights: ["Available for destination weddings & venue prep", "Punctual setup with professional portable lighting", "Simultaneous group scheduling for bride & family", "Subject to date availability & advance reservation"]
  }
];

export const FAQS = [
  {
    q: "How are prices calculated for each makeup service?",
    a: "Prices are individually communicated to each customer based on selected makeup style, specific customer requirements, event date & details, location, and personal preferences. Enquire via WhatsApp or our custom form for a tailored quote."
  },
  {
    q: "How do I book an appointment?",
    a: "You can book directly via WhatsApp at +91 6351106634 or use the custom enquiry form on this website. Anjum will personally check date availability and send quotation details."
  },
  {
    q: "Does Anjum travel to venues outside Jamnagar?",
    a: "Yes! On-location makeup services are offered at wedding venues, hotels, and homes across Jamnagar and surrounding regions of Gujarat, subject to advance booking and travel arrangements."
  },
  {
    q: "Can I schedule a trial session at the Jamnagar home studio?",
    a: "Yes, pre-bridal trials and consultations can be arranged at Anjum's peaceful home studio in Jamnagar. Enquire early to secure your preferred date."
  }
];
