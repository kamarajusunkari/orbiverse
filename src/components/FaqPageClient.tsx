"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  HelpCircle,
  Minus,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ALL_FAQS, FAQ_CATEGORIES, FaqCategory } from "@/data/faqs";

export default function FaqPageClient() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_FAQS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        (item.serviceLabel && item.serviceLabel.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const getCount = (cat: FaqCategory) =>
    cat === "All"
      ? ALL_FAQS.length
      : ALL_FAQS.filter((f) => f.category === cat).length;

  return (
    <div className="min-h-screen bg-white text-black flex flex-col justify-between selection:bg-[#B0E0E6] selection:text-[#101063]">
      <Navbar />

      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 flex-grow">
        {/* Hero Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B0E0E6]/45 border border-[#B0E0E6] text-[#101063] text-xs font-bold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#101063]" />
            <span>HELP CENTER · ALL FAQS</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-[56px] text-black leading-[1.12] mb-4">
            Frequently Asked{" "}
            <span className="font-punchline text-[#101063] underline decoration-[#B0E0E6] decoration-4 underline-offset-8">
              Questions
            </span>
          </h1>

          <p className="text-sm sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our growth sprints, paid media, SEO &amp; AEO, web engineering, pricing, and attribution stack.
          </p>

          {/* Search Input */}
          <div className="mt-7 max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search any question (e.g. ROAS, Shopify, CAPI, AEO, pricing)..."
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#f8fafd] border border-slate-200 focus:border-[#101063] focus:bg-white text-sm text-black placeholder:text-slate-400 outline-none transition-all shadow-2xs"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start lg:justify-center overflow-x-auto no-scrollbar pb-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter FAQs by category"
            className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#f8fafd] border border-slate-200/90"
          >
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenIndex(0);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#101063] text-white shadow-sm"
                      : "text-slate-700 hover:text-[#101063] hover:bg-[#B0E0E6]/35"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-mono ${
                      isActive
                        ? "bg-[#B0E0E6] text-[#101063]"
                        : "bg-white text-slate-500 border border-slate-200/80"
                    }`}
                  >
                    {getCount(cat)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Body: Left Support Card + Right FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl bg-[#101063] text-white border border-[#101063] shadow-lg relative lg:sticky lg:top-28">
            <div className="w-12 h-12 rounded-2xl bg-[#B0E0E6] text-[#101063] flex items-center justify-center mb-5">
              <HelpCircle className="w-6 h-6" />
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl text-white leading-snug mb-2">
              Still have a{" "}
              <span className="font-punchline text-[#B0E0E6]">question?</span>
            </h2>
            <p className="text-sm text-slate-200 mb-6 leading-relaxed">
              Book a 30-minute diagnostic session or reach out directly. Our senior growth architects will inspect your funnel and answer everything live.
            </p>

            <div className="flex flex-col gap-3">
              <Link
                href="/drift-audit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold bg-[#B0E0E6] text-[#101063] hover:bg-white transition-all shadow-sm"
              >
                <span>Get your growth plan</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-white/25 text-white hover:bg-white/10 transition-all"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          {/* Right Column: All FAQs Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3.5">
            {filteredFaqs.length === 0 ? (
              <div className="p-10 rounded-3xl border border-slate-200 bg-[#f8fafd] text-center">
                <p className="text-sm sm:text-base text-slate-600 mb-3">
                  No FAQs matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="px-5 py-2 rounded-full text-xs font-bold bg-[#101063] text-white cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={`${faq.category}-${faq.question}`}
                    className={`transition-all duration-200 rounded-2xl sm:rounded-3xl ${
                      isOpen
                        ? "bg-[#B0E0E6]/25 border border-[#B0E0E6] p-5 sm:p-7"
                        : "bg-white border border-slate-200/80 p-5 sm:px-6 hover:border-[#B0E0E6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-start justify-between text-left gap-4 cursor-pointer group"
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#101063]/8 text-[#101063]">
                          {faq.category}
                        </span>
                        <h3 className="font-heading text-base sm:text-xl text-black group-hover:text-[#101063] transition-colors leading-snug">
                          {faq.question}
                        </h3>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 transition-all ${
                          isOpen
                            ? "bg-[#101063] text-white"
                            : "bg-slate-100 text-black group-hover:bg-[#B0E0E6] group-hover:text-[#101063]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="mt-3.5 pt-3.5 border-t border-[#101063]/10">
                        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {faq.answer}
                        </p>
                        {faq.serviceHref && faq.serviceLabel && (
                          <div className="mt-3">
                            <Link
                              href={faq.serviceHref}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#101063] hover:underline"
                            >
                              <span>Explore {faq.serviceLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
