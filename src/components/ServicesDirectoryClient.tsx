"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  CATEGORIES_LIST,
  ServiceCategoryKey,
  servicesData,
} from "@/data/services";

export default function ServicesDirectoryClient() {
  const [activeCategory, setActiveCategory] = useState<"all" | ServiceCategoryKey>("all");

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") return servicesData;
    return servicesData.filter((s) => s.categoryKey === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#f8fafd] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
      {/* Top Sticky Glassmorphic Header */}
      <header className="w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600/15 via-blue-500/10 to-transparent p-1.5 border border-blue-500/25 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/0rbb.png"
                alt="Orbiverse growth marketing agency logo"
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
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#101b96] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden xs:inline">Back to Home</span>
              <span className="xs:hidden">Home</span>
            </Link>

            <Link
              href="/case-studies"
              className="hidden md:inline-flex items-center text-sm font-semibold text-slate-600 hover:text-[#101b96] transition-colors"
            >
              Case Studies
            </Link>

            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#101b96] hover:bg-[#0c1575] text-white shadow-sm hover:shadow-md transition-all"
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
          className="case-studies-grid-pattern absolute inset-x-0 top-0 h-[560px] pointer-events-none select-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
          }}
        />
        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-gradient-to-tr from-blue-500/12 via-indigo-500/8 to-cyan-400/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Hero Section */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-8 sm:pb-12 text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 mb-5"
          >
            <Link href="/" className="hover:text-[#101b96] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#101b96]">Services</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#101b96] text-xs font-extrabold uppercase tracking-wider mb-5 border border-blue-200/70">
            <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
            <span>CAPABILITIES &amp; SERVICES</span>
          </div>

          <h1 className="font-heading font-black tracking-[-0.035em] text-3xl sm:text-5xl lg:text-[54px] text-slate-950 leading-[1.14] max-w-4xl mx-auto">
            Growth Marketing Services for Businesses That{" "}
            <span className="text-[#101b96]">Want to Scale</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-5 leading-relaxed">
            As a full-funnel growth marketing agency, we build scalable businesses and keep them growing—with paid ads, SEO, AEO &amp; GEO, CRO, branding, web engineering, and AI automation.
          </p>
        </section>

        {/* Category Tabs */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar pb-2">
            <div
              role="tablist"
              aria-label="Filter services by category"
              className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === "all"
                    ? "bg-[#101b96] text-white shadow-md shadow-blue-900/20"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80"
                }`}
              >
                <span>All Services</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                    activeCategory === "all"
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {servicesData.length}
                </span>
              </button>

              {CATEGORIES_LIST.map((cat) => {
                const isActive = activeCategory === cat.key;
                const count = servicesData.filter(
                  (s) => s.categoryKey === cat.key
                ).length;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.key)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#101b96] text-white shadow-md shadow-blue-900/20"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="group rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:border-blue-300 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div>
                  <div className="relative w-full h-44 sm:h-48 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 mb-5">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2563eb]">
                      {service.categoryLabel}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      #{service.number}
                    </span>
                  </div>

                  <h2 className="font-heading text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug mb-2.5 group-hover:text-[#101b96] transition-colors">
                    {service.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex flex-col gap-1.5">
                    {service.deliverables.slice(0, 2).map((d) => (
                      <div
                        key={d}
                        className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span className="truncate">{d}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101b96] group-hover:underline">
                      <span>Explore Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#101b96] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Bottom Conversion Strip */}
          <div className="mt-14 sm:mt-18 rounded-3xl p-6 sm:p-8 md:p-10 bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Ready to scale?
              </span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-950">
                Get your growth plan and pinpoint your highest-ROI lever in 48 hours.
              </h2>
            </div>
            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold bg-[#101b96] hover:bg-[#1a25a8] text-white shadow-lg shadow-blue-900/25 hover:scale-105 active:scale-95 transition-all flex-shrink-0"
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
            <Link href="/case-studies" className="hover:text-[#101b96] transition-colors">
              Case Studies
            </Link>
            <span>·</span>
            <Link href="/privacy-policy" className="hover:text-[#101b96] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms-of-service" className="hover:text-[#101b96] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
