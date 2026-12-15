export type ServiceCategoryKey =
  | "paid-media"
  | "development"
  | "seo"
  | "brand"
  | "ai-analytics";

export interface CategoryMeta {
  key: ServiceCategoryKey;
  label: string;
  badge: string;
  tagline: string;
}

export const CATEGORIES_LIST: CategoryMeta[] = [
  {
    key: "paid-media",
    label: "Paid Media & PPC",
    badge: "PAID MEDIA & PPC",
    tagline: "High-ROAS Ad Campaigns & Funnels",
  },
  {
    key: "development",
    label: "Web & Software Development",
    badge: "WEB & SOFTWARE DEV",
    tagline: "Custom Web, UI/UX & E-Commerce",
  },
  {
    key: "seo",
    label: "Search & Organic Growth",
    badge: "SEARCH & AI VISIBILITY",
    tagline: "Technical SEO, AEO & GEO Authority",
  },
  {
    key: "brand",
    label: "Brand & Creative Content",
    badge: "BRANDING & CREATIVE ENGINE",
    tagline: "Positioning, Ad Creatives & Identity",
  },
  {
    key: "ai-analytics",
    label: "Autonomous AI & CRM",
    badge: "AI AUTOMATION & CRM",
    tagline: "Speed-to-Lead AI Bots & Pipeline Sync",
  },
];

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  category:
    | "paid-media"
    | "development"
    | "seo"
    | "brand"
    | "ai-analytics"
    | "demand"
    | "measure";
  categoryKey: ServiceCategoryKey;
  categoryLabel: string;
  categorySubtitle: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  serviceType: string;
  subtitle: string;
  desc: string;
  job: string;
  judgedOn: string;
  weWont: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
  ctaLabel: string;
  ctaHref: string;
  accentColor: string;
}

export const SERVICE_SLUG_ALIASES: Record<string, string> = {
  "technical-seo": "seo",
  "brand-strategy": "branding-creative",
  "ai-lead-crm-automation": "ai-automation-crm",
  "aeo-geo-search-visibility": "aeo-geo",
  "ecommerce-portals": "ecommerce-development",
};

export const servicesData: ServiceItem[] = [
  // =========================================================================
  // 1. PERFORMANCE MARKETING & PAID ADS
  // =========================================================================
  {
    id: "performance-marketing",
    number: "01",
    category: "paid-media",
    categoryKey: "paid-media",
    categoryLabel: "PAID MEDIA & PPC",
    categorySubtitle: "Turn cold traffic into high-intent buyers with verified ROAS",
    title: "Performance Marketing & Paid Ads",
    h1: "Performance Marketing That Is Measured on Revenue",
    metaTitle: "Performance Marketing Agency in India | Orbiverse",
    metaDescription:
      "Google, Meta, YouTube and LinkedIn ads run by marketers who build businesses that scale, with every rupee tracked to revenue. Get your growth plan.",
    primaryKeyword: "performance marketing agency",
    secondaryKeywords: [
      "performance marketing agency India",
      "Google Ads agency",
      "Meta ads agency",
      "PPC management services",
    ],
    serviceType: "Performance marketing",
    subtitle: "Turn cold traffic into high-intent buyers with verified ROAS",
    desc: "As a performance marketing agency, we construct data-driven ad campaigns across Google Search, Meta (Instagram & Facebook), YouTube, and LinkedIn. Every rupee of ad spend is measured on one metric: net pipeline revenue.",
    job: "Capture in-market buyers across Meta, Google Search, Performance Max, YouTube, and LinkedIn, turning paid clicks into profitable customer acquisitions.",
    judgedOn: "Net ROAS, Cost Per Qualified Lead (CPQL), and Contribution Margin",
    weWont:
      "Report vanity clicks or keep underperforming ad sets alive because they 'might pick up'.",
    image: "/services/e5506b99-32d2-4538-bcf5-c1cec3ff9629.webp",
    imageAlt: "Performance marketing agency campaign and ROAS revenue dashboard",
    deliverables: [
      "Google Search & Shopping Ads",
      "Meta & Instagram Ads Scaling",
      "Precision Retargeting Funnels",
      "ROAS & CAC Optimization",
      "Audience & Creative Matrix Testing",
      "Monthly Cut / Keep / Double Audits",
    ],
    relatedSlugs: ["conversion-rate-optimization", "branding-creative", "ai-automation-crm"],
    faqs: [
      {
        question: "How is Orbiverse different from a typical performance marketing agency?",
        answer:
          "Most agencies report clicks and impressions. We connect server-side Conversions API (CAPI) and GA4 directly to your CRM or checkout revenue, so every rupee of ad spend is evaluated on net pipeline and contribution margin.",
      },
      {
        question: "Which ad platforms do you manage?",
        answer:
          "We run full-funnel campaigns across Google Search, Shopping & Performance Max, Meta (Instagram & Facebook), YouTube video ads, and LinkedIn B2B demand generation.",
      },
      {
        question: "Do we keep full ownership of our ad accounts and pixel data?",
        answer:
          "Yes, 100%. All ad accounts, Tag Manager containers, GA4 properties, and creative assets stay in your company's name with full administrative ownership.",
      },
      {
        question: "How quickly can paid ad campaigns go live?",
        answer:
          "During sprint zero (days 1–7), we audit your tracking, fix attribution gaps, and launch your initial structured campaign matrix within the first 7 to 10 business days.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#101b96",
  },

  // =========================================================================
  // 2. CONVERSION RATE OPTIMIZATION (CRO)
  // =========================================================================
  {
    id: "conversion-rate-optimization",
    number: "02",
    category: "paid-media",
    categoryKey: "paid-media",
    categoryLabel: "CRO & FUNNELS",
    categorySubtitle: "A faster page with a clearer offer improves every acquisition channel",
    title: "Conversion Rate Optimization (CRO)",
    h1: "Conversion Rate Optimization Services",
    metaTitle: "CRO Services | Conversion Rate Optimization | Orbiverse",
    metaDescription:
      "More sales from the traffic you already have. Our marketers fix funnels, landing pages and checkout so your business scales without wasted spend.",
    primaryKeyword: "conversion rate optimization services",
    secondaryKeywords: [
      "CRO agency India",
      "landing page optimization",
      "A/B testing services",
      "funnel optimization",
    ],
    serviceType: "Conversion rate optimization",
    subtitle: "More sales from the traffic you already have",
    desc: "Our conversion rate optimization services diagnose friction across your entire checkout and lead funnel. Through high-converting landing page engineering, multi-variant A/B tests, and behavioral heatmaps, we turn existing traffic into reliable revenue.",
    job: "Convert existing visitors into paying customers. A clearer offer and frictionless checkout improves the unit economics of every paid and organic channel simultaneously.",
    judgedOn: "Visitor-to-lead and visitor-to-sale conversion rate lift",
    weWont:
      "Ship cosmetic redesigns without statistically significant split-testing and behavioral proof.",
    image: "/services/cro converstion rate optimization.webp",
    imageAlt: "Conversion rate optimization services and landing page A/B testing interface",
    deliverables: [
      "Landing Page Engineering",
      "A/B Multi-Variant Testing",
      "Checkout Drop-off Elimination",
      "Heatmap & User Session Audits",
      "Speed & Core Web Vitals Fixes",
      "Direct-Response Offer Redesign",
    ],
    relatedSlugs: ["performance-marketing", "ui-ux-design", "ecommerce-development"],
    faqs: [
      {
        question: "When should a brand invest in conversion rate optimization services?",
        answer:
          "As soon as you have consistent paid or organic traffic. Improving your landing page conversion rate from 1.5% to 3% doubles your revenue from the exact same ad budget.",
      },
      {
        question: "What do you test during a CRO sprint?",
        answer:
          "We test above-the-fold offer clarity, social proof placement, mobile checkout steps, form friction, pricing framing, and page load speed using real session recordings and A/B tests.",
      },
      {
        question: "Do you build the optimized landing pages yourselves?",
        answer:
          "Yes. Our CRO strategists and full-stack engineers design, code, and deploy custom high-speed landing pages without waiting on external dev queues.",
      },
      {
        question: "How does CRO help Meta and Google Ads performance?",
        answer:
          "Higher conversion rates lower your Cost Per Acquisition (CPA) and feed stronger purchase signals back to ad algorithms, unlocking higher profitable ad spend.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#2563eb",
  },

  // =========================================================================
  // 3. TECHNICAL SEO & SEARCH AUTHORITY
  // =========================================================================
  {
    id: "seo",
    number: "03",
    category: "seo",
    categoryKey: "seo",
    categoryLabel: "ORGANIC SEARCH",
    categorySubtitle: "Capture commercial search intent and lower blended CAC",
    title: "Technical SEO & Search Authority",
    h1: "SEO Services That Bring Qualified Leads",
    metaTitle: "SEO Services & Technical SEO Agency | Orbiverse",
    metaDescription:
      "SEO from a team of marketers who build businesses to scale: technical fixes, content and links that bring steady organic traffic and qualified leads.",
    primaryKeyword: "SEO services",
    secondaryKeywords: [
      "SEO agency India",
      "technical SEO audit",
      "ecommerce SEO",
      "B2B SEO services",
    ],
    serviceType: "Search engine optimization",
    subtitle: "Capture commercial search intent and lower blended CAC",
    desc: "Our SEO services combine technical Core Web Vitals audits, high-intent commercial keyword capture, and authoritative backlink architectures so every customer who finds you on Google search is one you did not pay a click for.",
    job: "Capture commercial Google search queries, lower customer acquisition costs, and build compounding organic authority.",
    judgedOn: "Qualified organic search leads, top-3 keyword rankings, and pipeline revenue",
    weWont:
      "Chase vanity search queries that never convert, or build spam backlinks that risk Google penalties.",
    image: "/services/seo.webp",
    imageAlt: "Technical SEO services audit and organic search growth analytics",
    deliverables: [
      "Core Web Vitals & Technical Fixes",
      "High-Intent Commercial Keyword Plan",
      "Programmatic SEO & Content Silos",
      "High-Authority Backlink Acquisition",
      "Schema Markup & Crawl Architecture",
      "Competitor Gap & Rank Tracking",
    ],
    relatedSlugs: ["aeo-geo", "web-development", "conversion-rate-optimization"],
    faqs: [
      {
        question: "How long do SEO services take to show measurable results?",
        answer:
          "Technical fixes and on-page commercial optimization often lift rankings within 4–8 weeks, while competitive non-branded authority compounds meaningfully over 3–6 months.",
      },
      {
        question: "What is included in your technical SEO audit?",
        answer:
          "We audit crawlability, indexation bloat, Core Web Vitals (LCP, CLS, INP), canonical tags, internal linking architecture, structured schema markup, and mobile rendering.",
      },
      {
        question: "Do you handle both B2B and e-commerce SEO?",
        answer:
          "Yes. For e-commerce brands we optimize collection/product architecture and faceted navigation; for B2B and service companies we build high-intent comparison, solution, and local landing pages.",
      },
      {
        question: "How does SEO work alongside AEO & GEO?",
        answer:
          "Strong technical SEO, clean schema markup, and authoritative citations form the foundation that AI engines like ChatGPT, Perplexity, and Google AI Overviews rely on to cite your brand.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#7c3aed",
  },

  // =========================================================================
  // 4. BRAND POSITIONING & CREATIVE ENGINE
  // =========================================================================
  {
    id: "branding-creative",
    number: "04",
    category: "brand",
    categoryKey: "brand",
    categoryLabel: "CREATIVE & BRAND",
    categorySubtitle: "Give people an unmistakable reason to choose you",
    title: "Brand Positioning & Creative Engine",
    h1: "Brand Positioning and Creative That Sells",
    metaTitle: "Brand Positioning & Creative Agency | Orbiverse",
    metaDescription:
      "Brand strategy, identity, ad creatives and video from marketers who build brands to scale. Creative that looks right and sells. Get your growth plan.",
    primaryKeyword: "branding agency",
    secondaryKeywords: [
      "brand strategy agency India",
      "creative agency",
      "ad creative production",
      "brand identity design",
    ],
    serviceType: "Brand positioning and creative production",
    subtitle: "Creative that looks right and sells at scale",
    desc: "As a performance-driven branding agency, we unite sharp market positioning, visual identity systems, and weekly ad creative production so every marketing rupee starts with an unmistakable trust advantage.",
    job: "Build category authority and produce scroll-stopping creative assets that earn attention, lower CPA, and scale winning ad campaigns.",
    judgedOn: "Hook rate, hold rate, brand recall, and conversion lift across channels",
    weWont:
      "Deliver a logo file in isolation without the positioning narrative and performance creatives that make it commercial.",
    image: "/services/brand postitoning.webp",
    imageAlt: "Branding agency visual identity and ad creative production system",
    deliverables: [
      "Market & Competitor Positioning",
      "Core Messaging Framework & Tone of Voice",
      "Logo Design & Complete Visual Systems",
      "Monthly Ad Creative & Video Batches",
      "Direct-Response Copywriting & Hooks",
      "Brand Guidelines & Asset Library",
    ],
    relatedSlugs: ["performance-marketing", "ui-ux-design", "web-development"],
    faqs: [
      {
        question: "What makes Orbiverse different from a traditional branding agency?",
        answer:
          "Traditional branding stops at aesthetics. We pair brand strategy and visual identity with direct-response ad creative testing so your brand looks premium and converts cold traffic.",
      },
      {
        question: "Do you produce video ads and static creatives for Meta & YouTube?",
        answer:
          "Yes. Our creative engine produces weekly batches of UGC-style scripts, motion graphics, static comparison ads, and multiple 3-second hook variations.",
      },
      {
        question: "Can you refresh an existing brand without starting from zero?",
        answer:
          "Yes. We frequently sharpen positioning, messaging hierarchy, typography, and ad creative templates for scaling brands without losing existing equity.",
      },
      {
        question: "What deliverables do we receive for brand identity?",
        answer:
          "You receive a complete positioning playbook, logo suite, color & typography system, reusable Figma ad templates, and brand usage guidelines.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#059669",
  },

  // =========================================================================
  // 5. AUTONOMOUS AI & CRM PIPELINE VELOCITY
  // =========================================================================
  {
    id: "ai-automation-crm",
    number: "05",
    category: "ai-analytics",
    categoryKey: "ai-analytics",
    categoryLabel: "AI & AUTOMATION",
    categorySubtitle: "Eliminate manual lead follow-up and close deals faster",
    title: "Autonomous AI & CRM Pipeline Velocity",
    h1: "AI Automation and CRM Built Around Your Pipeline",
    metaTitle: "AI Automation & CRM Solutions | Orbiverse",
    metaDescription:
      "AI workflows, CRM setup and lead automation on HubSpot, Salesforce and WhatsApp, so your business can scale without losing a single lead.",
    primaryKeyword: "AI automation services",
    secondaryKeywords: [
      "CRM implementation",
      "marketing automation agency",
      "HubSpot partner India",
      "WhatsApp lead automation",
    ],
    serviceType: "AI automation and CRM integration",
    subtitle: "Scale your pipeline without losing a single lead",
    desc: "Our AI automation services integrate intelligent lead-qualification workflows, instant WhatsApp/SMS triggers, and HubSpot or Salesforce CRM pipelines so your sales team responds in seconds with zero human lag.",
    job: "Qualify inbound leads instantly 24/7, book meetings directly onto sales calendars, and sync revenue attribution back into your ad platforms.",
    judgedOn: "Speed-to-lead response time (<60s) and lead-to-opportunity qualification rate",
    weWont:
      "Let hot inbound leads sit unanswered overnight or deploy rigid, robotic conversation loops.",
    image: "/services/autonomus ai and crm.webp",
    imageAlt: "AI automation services and CRM pipeline integration workflow",
    deliverables: [
      "Autonomous AI Lead Qualification Bots",
      "Instant WhatsApp & SMS Notification Loops",
      "HubSpot, Salesforce & Zoho CRM Pipelines",
      "Automated Calendar Booking Workflows",
      "Server-Side CAPI & Offline Conversion Sync",
      "Multi-Touch Revenue Attribution Dashboards",
    ],
    relatedSlugs: ["performance-marketing", "web-development", "conversion-rate-optimization"],
    faqs: [
      {
        question: "Which CRMs do your AI automation services support?",
        answer:
          "We implement and automate pipelines in HubSpot, Salesforce, Zoho CRM, LeadSquared, and custom PostgreSQL/Node.js backends via webhooks and APIs.",
      },
      {
        question: "How does WhatsApp lead automation improve conversion?",
        answer:
          "Leads go cold within 5 minutes. Instant automated WhatsApp follow-ups engage prospects in under 60 seconds, qualify budget/intent, and book calendar slots automatically.",
      },
      {
        question: "Can CRM deal stages feed back into Google and Meta Ads?",
        answer:
          "Yes. We configure offline conversion sync (CAPI and Google Enhanced Conversions) so ad algorithms optimize for qualified deals and closed revenue rather than raw form fills.",
      },
      {
        question: "How long does a CRM & AI automation setup take?",
        answer:
          "Core pipeline setup, WhatsApp triggers, and attribution tracking typically go live within 10 to 14 business days.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#d97706",
  },

  // =========================================================================
  // 6. FULL-STACK WEB & NEXT.JS APPLICATIONS
  // =========================================================================
  {
    id: "web-development",
    number: "06",
    category: "development",
    categoryKey: "development",
    categoryLabel: "WEB ENGINEERING",
    categorySubtitle: "Sub-second Next.js, React, and WordPress builds engineered to convert",
    title: "Full-Stack Web & Next.js Applications",
    h1: "Website and Web App Development",
    metaTitle: "Website & Web App Development Company | Orbiverse",
    metaDescription:
      "Websites and web apps built by marketers and engineers on Next.js, React and WordPress. Fast, SEO-ready and designed to grow your business.",
    primaryKeyword: "website development company",
    secondaryKeywords: [
      "Next.js development company",
      "web application development India",
      "WordPress development",
    ],
    serviceType: "Website and web application development",
    subtitle: "Fast, SEO-ready web platforms engineered for growth",
    desc: "As a growth-focused website development company, we build high-velocity websites and custom web apps on Next.js, React, TypeScript, and WordPress—combining sub-second load speeds with clean SEO architecture.",
    job: "Architect, build, and deploy production-grade websites and web applications that load in milliseconds and convert paid and organic traffic effortlessly.",
    judgedOn: "System uptime (99.99%), Core Web Vitals (95+ Lighthouse), and conversion lift",
    weWont:
      "Deliver unmaintainable spaghetti code or slow, bloated templates that hurt paid ad Quality Scores.",
    image: "/services/web developement.webp",
    imageAlt: "Website development company Next.js and React engineering showcase",
    deliverables: [
      "Full-Stack Next.js & React Web Apps",
      "Custom High-Converting Landing Pages",
      "WordPress & Headless CMS Builds",
      "REST & GraphQL Microservice APIs",
      "Core Web Vitals & Speed Engineering",
      "Continuous Automated Testing & CI/CD",
    ],
    relatedSlugs: ["ui-ux-design", "ecommerce-development", "seo"],
    faqs: [
      {
        question: "What tech stack does your website development company use?",
        answer:
          "We specialize in Next.js, React, TypeScript, Tailwind CSS, Node.js, and PostgreSQL for custom web apps, as well as clean, fast WordPress builds when editorial flexibility is preferred.",
      },
      {
        question: "Are your websites built with SEO and tracking pre-configured?",
        answer:
          "Yes. Every build ships with server-side rendering/SSG, semantic HTML, structured schema markup, XML sitemaps, Google Tag Manager, and GA4 ready from day one.",
      },
      {
        question: "How fast will our new website load?",
        answer:
          "We engineer for sub-second first contentful paint and 90+ Google Lighthouse performance scores on mobile.",
      },
      {
        question: "Can you migrate our existing site without losing SEO rankings?",
        answer:
          "Yes. We map every legacy URL with 301 redirects, preserve metadata equity, and audit Search Console before and after launch.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#3b82f6",
  },

  // =========================================================================
  // 7. UI/UX PRODUCT DESIGN & SYSTEMS
  // =========================================================================
  {
    id: "ui-ux-design",
    number: "07",
    category: "development",
    categoryKey: "development",
    categoryLabel: "UI/UX PRODUCT DESIGN",
    categorySubtitle: "Pixel-perfect interfaces and design systems built for clarity and retention",
    title: "UI/UX Product Design & Systems",
    h1: "UI/UX Design and Product Design Systems",
    metaTitle: "UI/UX Design Agency | Product Design Systems | Orbiverse",
    metaDescription:
      "UI/UX design shaped by marketers who build products to scale: research, wireframes, interfaces and design systems that are easy to use and convert.",
    primaryKeyword: "UI UX design agency",
    secondaryKeywords: [
      "product design agency India",
      "app UI design",
      "design system services",
      "UX audit",
    ],
    serviceType: "UI/UX design and design systems",
    subtitle: "Interfaces and design systems engineered to convert",
    desc: "As a conversion-minded UI UX design agency, we craft user research, wireframes, interactive Figma prototypes, and scalable design systems that turn complex workflows into intuitive digital experiences.",
    job: "Eliminate user confusion and elevate brand perception through research-backed UX flows and interactive Figma design systems.",
    judgedOn: "Task completion rate, reduced funnel drop-off, and user engagement",
    weWont:
      "Ship pretty mockups that ignore conversion hierarchy, mobile thumb zones, or developer handoff standards.",
    image: "/services/ui ux.webp",
    imageAlt: "UI UX design agency Figma product design system and interface prototype",
    deliverables: [
      "UX Audits & User Journey Mapping",
      "Wireframes & Interactive Figma Prototypes",
      "Multi-Brand Design Systems",
      "Mobile-First Responsive Interfaces",
      "Micro-Interactions & Motion Specs",
      "Developer-Ready Component Handoff",
    ],
    relatedSlugs: ["web-development", "conversion-rate-optimization", "branding-creative"],
    faqs: [
      {
        question: "What makes Orbiverse's UI UX design agency approach different?",
        answer:
          "Our designers work directly alongside performance marketers and full-stack engineers, so every layout is grounded in real user behavior, visual hierarchy, and conversion data.",
      },
      {
        question: "Do you deliver full Figma design systems?",
        answer:
          "Yes. We build tokenized color, typography, spacing, and reusable component libraries in Figma with clean documentation for rapid engineering handoff.",
      },
      {
        question: "Can we start with a UX audit of our existing product or website?",
        answer:
          "Yes. We audit your current user journeys, pinpoint drop-off screens, and deliver prioritized wireframe fixes before committing to a full redesign.",
      },
      {
        question: "Do you design for both web applications and mobile apps?",
        answer:
          "Yes. We design responsive SaaS dashboards, D2C storefronts, and native iOS/Android mobile app interfaces.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#2563eb",
  },

  // =========================================================================
  // 8. AEO & GEO – AI SEARCH VISIBILITY
  // =========================================================================
  {
    id: "aeo-geo",
    number: "08",
    category: "seo",
    categoryKey: "seo",
    categoryLabel: "AI SEARCH & GEO",
    categorySubtitle: "Get cited in ChatGPT, Google AI Overviews, Gemini & Perplexity",
    title: "AEO & GEO – AI Search Visibility",
    h1: "AEO & GEO: Get Found in AI Search",
    metaTitle: "AEO & GEO Services | AI Search Optimization | Orbiverse",
    metaDescription:
      "Get your brand cited in ChatGPT, Google AI Overviews, Gemini and Perplexity. AEO and GEO from a marketing team that builds businesses to scale.",
    primaryKeyword: "AEO and GEO services",
    secondaryKeywords: [
      "generative engine optimization",
      "answer engine optimization",
      "AI search optimization",
      "AI Overviews optimization",
      "ChatGPT SEO",
    ],
    serviceType: "Answer Engine and Generative Engine Optimization",
    subtitle: "Dominate Answer Engine and Generative Search Visibility",
    desc: "Our AEO and GEO services engineer brand knowledge graphs, structured entity markup, and authoritative digital citations so AI answer engines—ChatGPT, Perplexity, Gemini, and Google AI Overviews—recommend your brand first.",
    job: "Capture generative AI search impressions, citation mindshare, and high-intent buyer traffic from next-generation AI answer engines.",
    judgedOn: "AI Overview citation frequency, answer engine market share, and referral revenue",
    weWont:
      "Rely on obsolete keyword stuffing without verifiable schema entity graphs and authoritative citations.",
    image: "/services/seo.webp",
    imageAlt: "AEO and GEO services for AI search visibility in ChatGPT and Google AI Overviews",
    deliverables: [
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)",
      "Knowledge Graph & Schema Markup",
      "Perplexity & OpenAI Entity Seeding",
      "Authoritative Digital PR Citations",
      "AI Overview Brand Sentiment Tracking",
    ],
    relatedSlugs: ["seo", "web-development", "branding-creative"],
    faqs: [
      {
        question: "What is the difference between SEO and AEO and GEO services?",
        answer:
          "Traditional SEO optimizes for 10 blue links. AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization) structure your content, entities, and third-party authority so AI models directly cite and recommend your brand in synthesized answers.",
      },
      {
        question: "Which AI platforms do AEO & GEO target?",
        answer:
          "We optimize visibility across ChatGPT Search, Google AI Overviews, Google Gemini, Perplexity, and Claude web search.",
      },
      {
        question: "How do you measure AI search visibility?",
        answer:
          "We track prompt-level brand mention share, citation URLs, sentiment accuracy, and AI referral traffic in GA4.",
      },
      {
        question: "Do we need technical SEO before starting AEO & GEO?",
        answer:
          "Clean technical SEO and structured JSON-LD schema accelerate AEO & GEO results, so we bundle foundational entity schema and llms.txt optimization right into sprint one.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#7c3aed",
  },

  // =========================================================================
  // 9. E-COMMERCE & DIGITAL STOREFRONTS
  // =========================================================================
  {
    id: "ecommerce-development",
    number: "09",
    category: "development",
    categoryKey: "development",
    categoryLabel: "HEADLESS COMMERCE",
    categorySubtitle: "High-speed Shopify, WooCommerce & Next.js storefronts built to sell",
    title: "E-Commerce & Digital Storefronts",
    h1: "E-commerce Websites Built to Sell",
    metaTitle: "E-commerce Website Development | Shopify | Orbiverse",
    metaDescription:
      "Shopify and WooCommerce stores built by marketers who scale D2C brands, with fast pages, a clean checkout and tracking set up from day one.",
    primaryKeyword: "ecommerce website development",
    secondaryKeywords: [
      "Shopify development agency India",
      "WooCommerce development",
      "D2C website development",
    ],
    serviceType: "E-commerce website development",
    subtitle: "High-speed storefronts engineered for maximum AOV",
    desc: "Our ecommerce website development team builds high-converting Shopify, WooCommerce, and headless Next.js stores engineered for D2C scale—with blazing mobile speed, frictionless checkout, and accurate tracking from day one.",
    job: "Deliver friction-free commerce experiences that load in milliseconds and turn casual browsers into repeat buyers.",
    judgedOn: "Cart completion rate, checkout speed, and Average Order Value (AOV)",
    weWont:
      "Rely on bloated off-the-shelf themes and heavy plugins that drag down mobile conversion speed.",
    image: "/services/ecommere.webp",
    imageAlt: "Ecommerce website development Shopify and D2C storefront showcase",
    deliverables: [
      "Custom Shopify & WooCommerce Storefronts",
      "Headless Next.js Commerce Builds",
      "1-Click Frictionless Checkout Funnels",
      "Custom Bundle & AOV Upsell Builders",
      "Server-Side CAPI & Purchase Tracking",
      "Subscription & Recurring Billing",
    ],
    relatedSlugs: ["conversion-rate-optimization", "performance-marketing", "ui-ux-design"],
    faqs: [
      {
        question: "Which platforms do you use for ecommerce website development?",
        answer:
          "We build custom Shopify / Shopify Plus stores, WooCommerce platforms, and headless Next.js commerce storefronts tailored to your SKU count and growth stage.",
      },
      {
        question: "How do you increase Average Order Value (AOV) on our store?",
        answer:
          "We engineer native bundle builders, tiered cart progress bars, one-click post-purchase upsells, and subscription options directly into the shopping flow.",
      },
      {
        question: "Is purchase tracking set up properly from day one?",
        answer:
          "Yes. Every storefront launches with verified GA4 enhanced e-commerce events, Meta Conversions API (CAPI), and Google Ads conversion tracking.",
      },
      {
        question: "Can you redesign and speed up an existing slow Shopify store?",
        answer:
          "Yes. We audit app bloat, refactor Liquid/JS bottlenecks, and deploy clean conversion-tested product and collection templates.",
      },
    ],
    ctaLabel: "Get your growth plan",
    ctaHref: "/drift-audit",
    accentColor: "#0284c7",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  const canonicalSlug = SERVICE_SLUG_ALIASES[slug] || slug;
  return servicesData.find((s) => s.id === canonicalSlug);
}
