export type ServiceDiscipline =
  | "Web Development"
  | "Digital Marketing"
  | "Branding & UI/UX"
  | "AI & Automation";

export interface CaseStudyItem {
  id: string;
  number: string;
  title: string;
  category: string;
  serviceTags: ServiceDiscipline[];
  desc: string;
  fullDesc: string;
  challenge: string;
  solution: string;
  website: string;
  image: string;
  impact: string[];
  metrics: { label: string; value: string }[];
  featured?: boolean;
}

export const CASE_STUDY_TABS: ("All" | ServiceDiscipline)[] = [
  "All",
  "Web Development",
  "Digital Marketing",
  "Branding & UI/UX",
  "AI & Automation",
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "naturalth-cosmetics",
    number: "01",
    title: "Naturalth Cosmetics",
    category: "Beauty, Skincare & E-commerce",
    serviceTags: ["Web Development", "Digital Marketing", "Branding & UI/UX"],
    desc: "A skincare e-commerce experience featuring nature-derived, peptide-powered skincare and innovative face ice therapy products, with a focus on product discovery and customer experience.",
    fullDesc:
      "A skincare e-commerce experience featuring nature-derived, peptide-powered skincare and innovative face ice therapy products, with a focus on intuitive product discovery and seamless customer experience.",
    challenge:
      "Customers struggled to choose the right peptide & cryo-skincare routine from a growing catalog, leading to high bounce rates on product pages and low repeat purchase velocity.",
    solution:
      "Engineered a high-speed storefront paired with an interactive skin routine discovery flow, visual ingredient storytelling, and performance ad funnels tuned for recurring subscription signups.",
    website: "https://naturalthcosmetics.com/",
    image: "/case-studies/naturalth.jpg",
    impact: ["Interactive Routine Quiz", "Visual Discovery Flow", "Recurring Subscription"],
    metrics: [
      { label: "Checkout Flow", value: "Frictionless" },
      { label: "Discovery UX", value: "Guided Quiz" },
      { label: "Retention", value: "Subscription Ready" },
    ],
    featured: true,
  },
  {
    id: "ayuronix",
    number: "02",
    title: "Ayuronix",
    category: "Ayurvedic Wellness & E-commerce",
    serviceTags: ["Web Development", "Digital Marketing", "AI & Automation"],
    desc: "An online shopping platform for Himalayan Shilajit and Ayurvedic wellness products, bringing traditional ingredients and modern product presentation together.",
    fullDesc:
      "An online shopping platform for Himalayan Shilajit and Ayurvedic wellness products, bringing traditional ingredients and modern product presentation together with verified ingredient transparency and trust badges.",
    challenge:
      "In the competitive wellness & Shilajit category, buyers are skeptical of purity claims, causing high CPA on Meta and Google ads when landing on generic product pages.",
    solution:
      "Built trust-centered conversion landers with lab-report verification, clean mobile-first UX, server-side CAPI tracking, and automated post-purchase retention workflows.",
    website: "https://ayuronix.com/",
    image: "/case-studies/ayuronix.jpg",
    impact: ["Trust-Centered Funnels", "High-Converting Landers", "Automated Retention"],
    metrics: [
      { label: "Trust Architecture", value: "Lab Verified" },
      { label: "Ad Tracking", value: "Server-Side CAPI" },
      { label: "Lifecycle", value: "Automated CRM" },
    ],
  },
  {
    id: "cattorini",
    number: "03",
    title: "Cattorini",
    category: "Luxury Italian Footwear & Fashion",
    serviceTags: ["Web Development", "Branding & UI/UX"],
    desc: "A premium e-commerce experience for an Italian footwear brand, showcasing handcrafted men's, women's and kids' collections inspired by heritage, craftsmanship and timeless design.",
    fullDesc:
      "A premium e-commerce experience for an Italian footwear brand, showcasing handcrafted men's, women's and kids' collections inspired by heritage, craftsmanship and timeless design with elevated editorial styling.",
    challenge:
      "Translating decades of Italian footwear craftsmanship into a digital flagship without sacrificing page speed or international multi-currency usability.",
    solution:
      "Designed an editorial luxury storefront with refined typography, effortless collection filtering across Men's, Women's & Kids' lines, and localized multi-currency checkout.",
    website: "https://cattoriniofficial.com/",
    image: "/case-studies/cattorini.jpg",
    impact: ["Luxury Editorial UX", "Global Multi-Currency", "Seamless Collection Filter"],
    metrics: [
      { label: "Design System", value: "Editorial Luxury" },
      { label: "Catalog Reach", value: "Multi-Currency" },
      { label: "Navigation", value: "Instant Filter" },
    ],
  },
  {
    id: "consciento",
    number: "04",
    title: "Consciento",
    category: "Organizational Psychology & Analytics",
    serviceTags: ["Web Development", "Digital Marketing", "AI & Automation"],
    desc: "A professional digital platform presenting science-based organizational psychology, psychological diagnostics, employee wellbeing solutions and data-driven workplace analytics.",
    fullDesc:
      "A professional digital platform presenting science-based organizational psychology, psychological diagnostics, employee wellbeing solutions and data-driven workplace analytics with enterprise security.",
    challenge:
      "Enterprise HR leaders needed to quickly grasp the ROI of evidence-based workplace psychometrics and book consultations without getting lost in academic jargon.",
    solution:
      "Architected a conversion-focused B2B platform with interactive diagnostic positioning, clear enterprise trust signals, and streamlined consultation booking pipelines.",
    website: "https://consciento.com/",
    image: "/case-studies/consciento.jpg",
    impact: ["Enterprise Lead Gen", "Interactive Diagnostic", "Data-First UX Architecture"],
    metrics: [
      { label: "Positioning", value: "B2B Enterprise" },
      { label: "Conversion", value: "Risk Assessment CTA" },
      { label: "Architecture", value: "Data-First UX" },
    ],
  },
  {
    id: "anthlete-nutrition",
    number: "05",
    title: "Anthlete Nutrition",
    category: "Sports Nutrition & E-commerce",
    serviceTags: ["Web Development", "Digital Marketing"],
    desc: "A sports nutrition e-commerce platform showcasing performance supplements, protein bars, hydration products and athlete-focused nutrition solutions, with a seamless shopping experience.",
    fullDesc:
      "A sports nutrition e-commerce platform showcasing performance supplements, protein bars, hydration products and athlete-focused nutrition solutions, engineered with a seamless shopping experience and high-converting checkout flows.",
    challenge:
      "Mobile shoppers arriving from performance video ads experienced slow load times and multi-step checkout drop-offs on high-SKU supplement catalogs.",
    solution:
      "Delivered a sub-1s mobile-optimized storefront with bold athletic visual hierarchy, smart search, and a high-velocity checkout flow built for paid social traffic.",
    website: "https://anthletenutritions.com/",
    image: "/case-studies/anthlete.jpg",
    impact: ["High-Velocity Checkout", "Mobile-Optimized Store", "Sub-1s Page Load"],
    metrics: [
      { label: "Performance", value: "Sub-1s Load" },
      { label: "Mobile UX", value: "Thumb-First" },
      { label: "Checkout", value: "High-Velocity" },
    ],
  },
  {
    id: "forestique",
    number: "06",
    title: "Forestique",
    category: "Skincare & Beauty E-commerce",
    serviceTags: ["Web Development", "Digital Marketing", "Branding & UI/UX"],
    desc: "A modern skincare storefront combining Ayurvedic ingredients with contemporary skincare science, featuring moisturizers, serums, sunscreens, cleansers and curated skincare kits.",
    fullDesc:
      "A modern skincare storefront combining Ayurvedic ingredients with contemporary skincare science, featuring moisturizers, serums, sunscreens, cleansers and curated skincare kits with frictionless mobile checkout.",
    challenge:
      "Increasing Average Order Value (AOV) across single-SKU skincare buyers while educating customers on Ayurvedic-meets-science formulations.",
    solution:
      "Built a clean, fast D2C storefront featuring curated skincare kits, custom bundle workflows, social proof integration, and conversion-tested product pages.",
    website: "https://forestique.co.in/",
    image: "/case-studies/forestique.jpg",
    impact: ["Custom Bundle Builder", "Blazing Fast Speed", "Social Proof Integration"],
    metrics: [
      { label: "AOV Lever", value: "Curated Kits" },
      { label: "Storefront", value: "D2C Optimized" },
      { label: "Trust", value: "Social Proof" },
    ],
  },
];
