import { servicesData } from "@/data/services";

export type FaqCategory =
  | "All"
  | "General & Sprints"
  | "Paid Ads & CRO"
  | "SEO & AEO/GEO"
  | "Brand & Creative"
  | "Web, UI/UX & E-Com"
  | "AI & CRM";

export interface UnifiedFaqItem {
  question: string;
  answer: string;
  category: Exclude<FaqCategory, "All">;
  serviceHref?: string;
  serviceLabel?: string;
}

const GENERAL_FAQS: UnifiedFaqItem[] = [
  {
    category: "General & Sprints",
    question: "What is a Drift Audit & Growth Plan?",
    answer:
      "A comprehensive 30-minute diagnostic session. We inspect your Meta & Google ad accounts, tracking architecture, and site conversion funnels before the call. You receive a live Drift Map showing where revenue is leaking, plus your top 3 prioritized fixes ranked by ROI. Yours to keep, whether or not we partner together.",
  },
  {
    category: "General & Sprints",
    question: "What makes Orbiverse different from standard agencies?",
    answer:
      "Most agencies report what they did — impressions, clicks, vanity metrics. We report what it brought back: qualified pipeline, verified ROAS, and bottom-line revenue. We integrate full-stack software engineering with growth marketing so your website, attribution, and ads pull toward one single revenue target.",
  },
  {
    category: "General & Sprints",
    question: "Do I keep full ownership of my ad accounts and data?",
    answer:
      "Yes, 100%. All ad accounts, Google Tag Manager containers, GA4 properties, and creative assets remain strictly under your company's name. You maintain total administrative control at all times.",
  },
  {
    category: "General & Sprints",
    question: "Why fix tracking before running or scaling ads?",
    answer:
      "Because otherwise every rupee spent after is pure guesswork. When tracking is broken or double-counted, ad algorithms optimize for the wrong conversion events. We establish server-side CAPI and GA4 tracking before scaling a single rupee.",
  },
  {
    category: "General & Sprints",
    question: "Can I request a custom engagement or sprint pilot?",
    answer:
      "Yes. We offer modular 60-day sprint pilots focused on your single biggest bottleneck (e.g., Conversion Rate Optimization or Server-Side Tracking setup) before committing to a multi-channel growth retainer.",
  },
  {
    category: "General & Sprints",
    question: "How soon can we launch after onboarding?",
    answer:
      "Our standard onboarding takes 5 to 7 business days. During sprint zero, we audit tracking, configure server-side attribution, establish KPI baselines, and deliver initial campaign architecture.",
  },
  {
    category: "General & Sprints",
    question: "Do I need all nine services?",
    answer:
      "No, almost nobody does. Most clients start with two or three channels that solve their most pressing revenue bottlenecks (e.g. Server-Side Tracking + Performance PPC + High-Converting Web Architecture). We add further channels only when numbers validate scale.",
  },
  {
    category: "General & Sprints",
    question: "Do you only work with startups?",
    answer:
      "No. We partner with ambitious D2C & e-commerce brands, education & franchising groups, real estate developers, B2B lead-generation teams, and scaling enterprises.",
  },
  {
    category: "General & Sprints",
    question: "How does your pricing work?",
    answer:
      "We offer transparent milestone-based project scopes for web/design builds and monthly performance retainers aligned to clear pipeline and revenue KPIs.",
  },
];

const SERVICE_CATEGORY_MAP: Record<string, Exclude<FaqCategory, "All">> = {
  "performance-marketing": "Paid Ads & CRO",
  "conversion-rate-optimization": "Paid Ads & CRO",
  seo: "SEO & AEO/GEO",
  "aeo-geo": "SEO & AEO/GEO",
  "branding-creative": "Brand & Creative",
  "web-development": "Web, UI/UX & E-Com",
  "ui-ux-design": "Web, UI/UX & E-Com",
  "ecommerce-development": "Web, UI/UX & E-Com",
  "ai-automation-crm": "AI & CRM",
};

export const ALL_FAQS: UnifiedFaqItem[] = [
  ...GENERAL_FAQS,
  ...servicesData.flatMap((service) =>
    service.faqs.map((faq) => ({
      category: SERVICE_CATEGORY_MAP[service.id] ?? "General & Sprints",
      question: faq.question,
      answer: faq.answer,
      serviceHref: `/services/${service.id}`,
      serviceLabel: service.title,
    }))
  ),
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  "All",
  "General & Sprints",
  "Paid Ads & CRO",
  "SEO & AEO/GEO",
  "Brand & Creative",
  "Web, UI/UX & E-Com",
  "AI & CRM",
];
