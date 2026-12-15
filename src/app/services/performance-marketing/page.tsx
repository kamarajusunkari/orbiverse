import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  HelpCircle,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
  Zap,
} from "lucide-react";
import { servicesData } from "@/data/services";

const service = servicesData.find((s) => s.id === "performance-marketing")!;

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
  alternates: {
    canonical: `https://www.orbiverse.co/services/${service.id}`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: `https://www.orbiverse.co/services/${service.id}`,
    title: service.metaTitle,
    description: service.metaDescription,
    images: [
      {
        url: service.image,
        width: 1200,
        height: 630,
        alt: service.imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: service.metaTitle,
    description: service.metaDescription,
    images: [service.image],
  },
};

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: service.title,
      serviceType: service.serviceType,
      description: service.metaDescription,
      url: `https://www.orbiverse.co/services/${service.id}`,
      provider: {
        "@type": "Organization",
        name: "Orbiverse",
        url: "https://www.orbiverse.co",
      },
      areaServed: {
        "@type": "Country",
        name: "India",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.orbiverse.co",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: "https://www.orbiverse.co/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title,
          item: `https://www.orbiverse.co/services/${service.id}`,
        },
      ],
    },
  ],
};

const CHANNELS = [
  {
    name: "Meta & Instagram Ads",
    tag: "PAID SOCIAL",
    desc: "Creative-led acquisition, Advantage+ Shopping campaigns, and server-side Conversions API (CAPI) so Meta optimizes for verified buyers—not cheap clicks.",
  },
  {
    name: "Google Search & PMax",
    tag: "HIGH-INTENT SEARCH",
    desc: "Capture ready-to-buy searchers with tightly segmented Search campaigns, Shopping feeds, and aggressive negative-keyword hygiene to stop budget leaks.",
  },
  {
    name: "YouTube Video Funnels",
    tag: "VIDEO ACQUISITION",
    desc: "Scroll-stopping 3-second hooks and direct-response video scripts engineered to turn cold audiences into warm, high-converting retargeting pools.",
  },
  {
    name: "LinkedIn B2B Demand Gen",
    tag: "ACCOUNT-BASED",
    desc: "Precision targeting by decision-maker title, company headcount, and industry vertical, synced directly with your CRM pipeline.",
  },
];

const EXECUTION_STEPS = [
  {
    step: "Step 01",
    title: "Tracking & Waste Audit",
    desc: "Fix broken pixels, deploy server-side CAPI + GA4, and immediately cut non-converting campaigns.",
  },
  {
    step: "Step 02",
    title: "Offer & Creative Matrix",
    desc: "Build high-contrast ad angles, hooks, and dedicated landing pages matched to buyer intent.",
  },
  {
    step: "Step 03",
    title: "Execute in Orbit",
    desc: "Launch structured testing sprints across Meta, Google, and YouTube with weekly creative refreshes.",
  },
  {
    step: "Step 04",
    title: "Cut / Keep / Double",
    desc: "Reallocate budget dynamically toward winning ad sets and compound net contribution margin.",
  },
];

export default function PerformanceMarketingPage() {
  const relatedServices = service.relatedSlugs
    .map((slug) => servicesData.find((s) => s.id === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="min-h-screen bg-[#f8fafd] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />

      {/* Top Sticky Glassmorphic Header */}
      <header className="w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600/15 via-blue-500/10 to-transparent p-1.5 border border-blue-500/25 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/0rbb.png"
                alt="Orbiverse logo"
                width={36}
                height={36}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="font-heading font-black text-2xl tracking-tight text-slate-950">
              ORBIVERSE
            </span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#101063] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">All Services</span>
              <span className="sm:hidden">Services</span>
            </Link>

            <Link
              href="/case-studies"
              className="hidden md:inline-flex items-center text-sm font-semibold text-slate-600 hover:text-[#101063] transition-colors"
            >
              Case Studies
            </Link>

            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#101063] hover:bg-[#0b0b47] text-white shadow-sm hover:shadow-md transition-all"
            >
              <span>Get your growth plan</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative flex-grow">
        {/* Technical Grid & Ambient Glows */}
        <div
          className="case-studies-grid-pattern absolute inset-x-0 top-0 h-[580px] pointer-events-none select-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
          }}
        />
        <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-gradient-to-tr from-blue-500/12 via-indigo-500/8 to-cyan-400/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Hero Section */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-12 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-[#101063] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#101063] transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#101063]">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#101063] text-xs font-extrabold uppercase tracking-wider mb-5 border border-blue-200/70">
                <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
                <span>PAID MEDIA &amp; PPC · SERVICE #01</span>
              </div>

              <h1 className="font-heading font-black tracking-[-0.035em] text-3xl sm:text-5xl lg:text-[54px] text-slate-950 leading-[1.12] mb-5">
                {service.h1}
              </h1>

              <p className="text-lg sm:text-xl font-bold text-[#101063] mb-4 leading-snug">
                {service.subtitle}
              </p>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
                {service.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/drift-audit"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm sm:text-base font-bold bg-[#101063] hover:bg-[#0b0b47] text-white shadow-lg shadow-blue-900/25 hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <span>Get your growth plan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full text-sm sm:text-base font-bold bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 shadow-2xs transition-all"
                >
                  <span>View Case Studies</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/90 shadow-xl shadow-slate-200/60">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 560px"
                    priority
                  />
                </div>
                <div className="mt-4 px-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1.5 text-[#101063]">
                    <TrendingUp className="w-3.5 h-3.5" />
                    META · GOOGLE · YOUTUBE · LINKEDIN
                  </span>
                  <span className="font-mono">SERVICE #01</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Channel Architecture Grid */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#101063] mb-2">
              <Layers className="w-3.5 h-3.5" />
              MULTI-CHANNEL ACQUISITION
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-4xl text-slate-950 tracking-tight">
              Where our performance marketing agency scales ROAS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {CHANNELS.map((ch) => (
              <div
                key={ch.name}
                className="rounded-3xl p-6 sm:p-7 bg-white border border-slate-200/90 shadow-xs hover:border-blue-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 text-[#101063] border border-blue-100">
                    {ch.tag}
                  </span>
                  <BarChart3 className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-heading font-black text-xl text-slate-950 mb-2">
                  {ch.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{ch.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3-Pillar Accountability Matrix */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/90 shadow-xs">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#101063] flex items-center justify-center mb-5 border border-blue-100">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-heading font-black text-lg sm:text-xl text-slate-950 mb-2.5">
                The Core Job
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.job}
              </p>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#101063] to-[#09093b] text-white border border-[#253dca] shadow-lg shadow-blue-950/15">
              <div className="w-11 h-11 rounded-2xl bg-white/15 text-white flex items-center justify-center mb-5 border border-white/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="font-heading font-black text-lg sm:text-xl text-white mb-2.5">
                What You Can Hold Us To
              </h2>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                {service.judgedOn}
              </p>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-white border border-slate-200/90 shadow-xs">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-5 border border-rose-100">
                <XCircle className="w-5 h-5" />
              </div>
              <h2 className="font-heading font-black text-lg sm:text-xl text-slate-950 mb-2.5">
                What We Won&apos;t Do
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.weWont}
              </p>
            </div>
          </div>
        </section>

        {/* Deliverables Grid */}
        <section className="relative z-10 bg-white border-y border-slate-200/90 py-14 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-50 text-[#101063] border border-blue-200/60 mb-3">
                <Zap className="w-3.5 h-3.5" />
                Scope &amp; Deliverables
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-4xl text-slate-950 tracking-tight">
                What&apos;s included in {service.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.deliverables.map((item, idx) => (
                <div
                  key={item}
                  className="p-6 rounded-2xl bg-[#f8fafd] border border-slate-200/80 flex items-start gap-4 hover:border-blue-300 hover:bg-white transition-all duration-200"
                >
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 border border-emerald-200/60 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono font-bold text-slate-400 block mb-1">
                      0{idx + 1}
                    </span>
                    <h3 className="font-heading font-bold text-base text-slate-900 leading-snug">
                      {item}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Orbit Execution */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#101063] block mb-2">
                THE ORBIT METHOD
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-4xl text-slate-950 tracking-tight">
                How we scale your paid acquisition
              </h2>
            </div>
            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#101063] hover:underline"
            >
              <span>Get your growth plan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXECUTION_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className={`rounded-3xl p-6 border ${
                  idx === 2
                    ? "bg-[#101063] text-white border-[#253dca] shadow-lg shadow-blue-950/15"
                    : "bg-white text-slate-900 border-slate-200/90 shadow-xs"
                }`}
              >
                <span
                  className={`font-heading text-2xl font-black block mb-2 ${
                    idx === 2 ? "text-white" : "text-[#101063]"
                  }`}
                >
                  {item.step}
                </span>
                <h3
                  className={`font-heading font-bold text-lg mb-2 ${
                    idx === 2 ? "text-white" : "text-slate-950"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    idx === 2 ? "text-blue-100" : "text-slate-600"
                  }`}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Block */}
        <section className="relative z-10 bg-white border-y border-slate-200/90 py-14 sm:py-20">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-blue-50 text-[#101063] border border-blue-200/60 mb-3">
                <HelpCircle className="w-3.5 h-3.5" />
                Frequently Asked Questions
              </span>
              <h2 className="font-heading font-black text-2xl sm:text-4xl text-slate-950 tracking-tight">
                Performance Marketing FAQs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="p-6 rounded-2xl bg-[#f8fafd] border border-slate-200/80"
                >
                  <h3 className="font-heading font-bold text-base sm:text-lg text-slate-950 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Services + Bottom Conversion Strip */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-950">
              Related growth capabilities
            </h2>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#101063] hover:underline"
            >
              <span>See Case Studies</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#101063] hover:shadow-md transition-all flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 block mb-1">
                    {other.categoryLabel}
                  </span>
                  <h3 className="font-heading font-bold text-base text-slate-900 group-hover:text-[#101063] transition-colors">
                    {other.title}
                  </h3>
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#101063] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 rounded-3xl p-6 sm:p-8 md:p-10 bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Stop Ad Spend Leakage
              </span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-950">
                Get a 48-hour diagnostic on your Meta &amp; Google ad accounts.
              </h2>
            </div>
            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold bg-[#101063] hover:bg-[#16167a] text-white shadow-lg shadow-blue-900/25 hover:scale-105 active:scale-95 transition-all flex-shrink-0"
            >
              <span>Get your growth plan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Orbiverse Media &amp; Strategy LLP. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/services" className="hover:text-[#101063] transition-colors">
              All Services
            </Link>
            <span>·</span>
            <Link href="/case-studies" className="hover:text-[#101063] transition-colors">
              Case Studies
            </Link>
            <span>·</span>
            <Link href="/privacy-policy" className="hover:text-[#101063] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms-of-service" className="hover:text-[#101063] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
