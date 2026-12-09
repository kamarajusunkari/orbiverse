"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  CASE_STUDY_TABS,
  CaseStudyItem,
  ServiceDiscipline,
} from "@/data/caseStudies";

export default function CaseStudiesPage() {
  const [activeTab, setActiveTab] = useState<"All" | ServiceDiscipline>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudyItem | null>(null);

  const filteredStudies = useMemo(() => {
    if (activeTab === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.serviceTags.includes(activeTab));
  }, [activeTab]);

  const getTabCount = (tab: "All" | ServiceDiscipline) => {
    if (tab === "All") return CASE_STUDIES.length;
    return CASE_STUDIES.filter((s) => s.serviceTags.includes(tab)).length;
  };

  return (
    <div className="min-h-screen bg-[#f8fafd] text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
      {/* Top Sticky Glassmorphic Header */}
      <header className="w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600/15 via-blue-500/10 to-transparent p-1.5 border border-blue-500/25 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/0rbb.png"
                alt="Orbiverse"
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
              href="/drift-audit"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold bg-[#101b96] hover:bg-[#0c1575] text-white shadow-sm hover:shadow-md transition-all"
            >
              <span>Free Drift Audit</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative flex-grow">
        {/* Technical Grid & Atmospheric Glows */}
        <div
          className="case-studies-grid-pattern absolute inset-x-0 top-0 h-[560px] pointer-events-none select-none"
          style={{
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 25%, black 45%, transparent 100%)",
          }}
        />
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-gradient-to-tr from-blue-500/12 via-indigo-500/8 to-cyan-400/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Hero Section */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8 sm:pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f3eeff] text-[#6d28d9] text-xs font-semibold mb-5 border border-[#e9d5ff]/70 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
            <span>OUR WORK · CASE STUDIES ARCHIVE</span>
          </div>

          <h1 className="font-heading font-black tracking-[-0.035em] text-3xl sm:text-5xl lg:text-[56px] text-slate-950 leading-[1.14] max-w-4xl mx-auto">
            Digital experiences built for{" "}
            <span className="relative inline-block text-[#101b96]">
              ambitious brands
              <svg
                className="absolute -bottom-2 sm:-bottom-2.5 left-0 w-full h-2.5 sm:h-3 text-[#84cc16] pointer-events-none overflow-visible"
                viewBox="0 0 250 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 7C22 2 42 12 62 7C82 2 102 12 122 7C142 2 162 12 182 7C202 2 222 12 248 7"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            .
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-5 leading-relaxed">
            Explore our complete portfolio across web engineering, e-commerce, performance marketing, and AI automation—each built to turn traffic into measurable revenue.
          </p>

          {/* Summary Stat Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-bold text-slate-700 shadow-2xs">
              <Layers className="w-3.5 h-3.5 text-[#101b96]" />
              <span>{CASE_STUDIES.length} Flagship Projects</span>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200/90 text-xs font-bold text-slate-700 shadow-2xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Web, Paid Media &amp; AI Systems</span>
            </div>
          </div>
        </section>

        {/* Interactive Filter Tabs */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
          <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar pb-2">
            <div
              role="tablist"
              aria-label="Filter projects by service discipline"
              className="inline-flex items-center gap-2 p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-xs"
            >
              {CASE_STUDY_TABS.map((tab) => {
                const isActive = activeTab === tab;
                const count = getTabCount(tab);
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#101b96] text-white shadow-md shadow-blue-900/20"
                        : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80"
                    }`}
                  >
                    <span>{tab}</span>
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

        {/* Case Studies Grid */}
        <section className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          {filteredStudies.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center">
              <p className="text-slate-600 font-medium">
                No case studies found in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredStudies.map((study, idx) => {
                const isHighlight = activeTab === "All" && idx === 0;
                return (
                  <article
                    key={study.id}
                    onClick={() => setSelectedStudy(study)}
                    className={`group rounded-3xl p-5 sm:p-6 flex flex-col justify-between border transition-all duration-300 cursor-pointer hover:-translate-y-1.5 hover:shadow-xl ${
                      isHighlight
                        ? "md:col-span-2 lg:col-span-2 bg-gradient-to-br from-[#101b96] via-[#121e9e] to-[#0a115c] border-[#253dca] text-white shadow-lg shadow-blue-950/15"
                        : "bg-white border-slate-200/90 text-slate-900 shadow-xs"
                    }`}
                  >
                    <div
                      className={`flex flex-col ${
                        isHighlight ? "lg:grid lg:grid-cols-12 lg:gap-7 lg:items-center" : ""
                      } h-full justify-between`}
                    >
                      {/* Top / Left Text Content */}
                      <div className={isHighlight ? "lg:col-span-6 flex flex-col justify-between h-full" : ""}>
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span
                                  className={`text-xs font-mono font-bold ${
                                    isHighlight ? "text-[#93c5fd]" : "text-[#2563eb]"
                                  }`}
                                >
                                  {study.number}.
                                </span>
                                <span
                                  className={`text-[11px] font-extrabold tracking-wider uppercase ${
                                    isHighlight ? "text-[#93c5fd]" : "text-[#2563eb]"
                                  }`}
                                >
                                  {study.category}
                                </span>
                              </div>
                              <h2
                                className={`font-heading text-xl sm:text-2xl font-black tracking-tight leading-tight ${
                                  isHighlight ? "text-white sm:text-3xl" : "text-slate-950"
                                }`}
                              >
                                {study.title}
                              </h2>
                            </div>

                            <a
                              href={study.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              title={`Visit ${study.title}`}
                              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 ${
                                isHighlight
                                  ? "bg-white/15 text-white hover:bg-white hover:text-[#101b96]"
                                  : "bg-slate-100 text-slate-900 hover:bg-[#101b96] hover:text-white"
                              }`}
                            >
                              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                          </div>

                          {/* Service Discipline Badges */}
                          <div className="flex flex-wrap gap-1.5 mb-3.5">
                            {study.serviceTags.map((tag) => (
                              <span
                                key={tag}
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase ${
                                  isHighlight
                                    ? "bg-white/12 text-blue-100 border border-white/15"
                                    : "bg-blue-50 text-[#101b96] border border-blue-100"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <p
                            className={`text-xs sm:text-sm leading-relaxed mb-4 ${
                              isHighlight
                                ? "text-blue-100/90"
                                : "text-slate-600 line-clamp-3"
                            }`}
                          >
                            {study.desc}
                          </p>
                        </div>

                        {/* Impact Highlights */}
                        <div className="space-y-3 mb-5 lg:mb-0">
                          <div className="flex flex-wrap gap-1.5">
                            {study.impact.map((item) => (
                              <span
                                key={item}
                                className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                                  isHighlight
                                    ? "bg-white/10 text-white"
                                    : "bg-slate-50 text-slate-700 border border-slate-200/80"
                                }`}
                              >
                                <CheckCircle2
                                  className={`w-3 h-3 ${
                                    isHighlight ? "text-[#84cc16]" : "text-emerald-500"
                                  }`}
                                />
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <span
                              className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                                isHighlight
                                  ? "text-white group-hover:underline"
                                  : "text-[#101b96] group-hover:underline"
                              }`}
                            >
                              Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                            </span>

                            <a
                              href={study.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                                isHighlight
                                  ? "text-blue-200 hover:text-white"
                                  : "text-slate-500 hover:text-[#101b96]"
                              }`}
                            >
                              Live Site <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Image Preview */}
                      <div
                        className={`relative w-full overflow-hidden rounded-2xl border ${
                          isHighlight
                            ? "lg:col-span-6 h-52 sm:h-64 lg:h-72 border-white/15 mt-4 lg:mt-0"
                            : "h-48 sm:h-52 border-slate-200/80 mt-4"
                        }`}
                      >
                        <Image
                          src={study.image}
                          alt={study.title}
                          fill
                          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          sizes={
                            isHighlight
                              ? "(max-width: 1024px) 100vw, 600px"
                              : "(max-width: 768px) 100vw, 420px"
                          }
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Bottom Conversion Strip */}
          <div className="mt-14 sm:mt-18 rounded-3xl p-6 sm:p-8 md:p-10 bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 block mb-1">
                Have a project in mind?
              </span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-slate-950">
                Let&apos;s turn your next big idea into a measurable growth engine.
              </h2>
            </div>
            <Link
              href="/drift-audit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm sm:text-base font-bold bg-[#101b96] hover:bg-[#1a25a8] text-white shadow-lg shadow-blue-900/25 hover:scale-105 active:scale-95 transition-all flex-shrink-0"
            >
              <span>Book Your Free Drift Audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      {/* Interactive Case Study Detail Modal */}
      {selectedStudy && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedStudy(null)}
        >
          <div
            className="relative bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-3xl w-full text-slate-900 shadow-2xl overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedStudy(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-1.5 pr-10">
              <span className="text-xs font-mono font-bold text-[#2563eb]">
                {selectedStudy.number}.
              </span>
              <span className="text-xs font-bold tracking-widest text-[#2563eb] uppercase">
                {selectedStudy.category}
              </span>
            </div>

            <h3 className="font-heading text-2xl sm:text-3xl font-black text-slate-950 mb-3">
              {selectedStudy.title}
            </h3>

            <div className="flex flex-wrap gap-1.5 mb-5">
              {selectedStudy.serviceTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-blue-50 text-[#101b96] border border-blue-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              {selectedStudy.fullDesc}
            </p>

            {/* Screenshot */}
            <div className="relative w-full h-56 sm:h-80 rounded-2xl overflow-hidden shadow-inner mb-6 border border-slate-200">
              <Image
                src={selectedStudy.image}
                alt={selectedStudy.title}
                fill
                className="object-cover object-top"
              />
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                  The Challenge
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedStudy.challenge}
                </p>
              </div>
              <div className="p-4 sm:p-5 rounded-2xl bg-blue-50/60 border border-blue-100">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#101b96] mb-2">
                  Our Solution
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {selectedStudy.solution}
                </p>
              </div>
            </div>

            {/* Key Deliverables */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Key Deliverables &amp; Focus Areas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedStudy.impact.map((stat, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs font-bold text-slate-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                    <span>{stat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <a
                href={selectedStudy.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:underline"
              >
                Visit Live Website <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedStudy(null)}
                  className="px-5 py-2.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href="/drift-audit"
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-bold bg-[#101b96] hover:bg-[#0c1575] text-white transition-all shadow-sm"
                >
                  <span>Build Similar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clean Subpage Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Orbiverse Media &amp; Strategy LLP. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#101b96] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/terms-of-service" className="hover:text-[#101b96] transition-colors">
              Terms of Service
            </Link>
            <span>·</span>
            <Link href="/drift-audit" className="hover:text-[#101b96] transition-colors">
              Free Drift Audit
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
