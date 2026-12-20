"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BarChart3, Megaphone, MousePointerClick, Search, TrendingUp } from "lucide-react";

const MARKETING_SERVICES = [
  { label: "Performance Marketing", href: "/services/performance-marketing" },
  { label: "Google & Meta Advertising", href: "/services/performance-marketing" },
  { label: "SEO, AEO & GEO", href: "/services/seo" },
  { label: "Social Media Marketing", href: "/services/branding-creative" },
  { label: "Conversion Rate Optimization", href: "/services/conversion-rate-optimization" },
  { label: "Creative Strategy & Production", href: "/services/branding-creative" },
  { label: "Marketing Analytics", href: "/services/performance-marketing" },
  { label: "Lead Generation", href: "/services/performance-marketing" },
];

const TOUCHPOINTS = [
  { icon: Megaphone, title: "Ad Creative", desc: "Scroll-stopping paid social & video" },
  { icon: Search, title: "Search & AI", desc: "SEO, AEO & GEO discovery" },
  { icon: MousePointerClick, title: "Landing Page", desc: "CRO-tuned conversion flows" },
  { icon: BarChart3, title: "Revenue Hub", desc: "Verified attribution & ROAS" },
];

export default function GrowMarketingPanel() {
  return (
    <section
      id="marketing"
      className="relative w-full py-10 sm:py-16 px-3 sm:px-6 lg:px-10 bg-[var(--bg-color)]"
    >
      <div
        className="relative max-w-[1600px] mx-auto rounded-[32px] sm:rounded-[48px] overflow-hidden border border-[#101014]/5 dark:border-white/10"
        style={{
          background:
            "linear-gradient(135deg, #FCE7D9 0%, #F7DCF0 48%, #E4DCFF 100%)",
        }}
      >
        <div className="p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center text-[#101014]">
          {/* Left Layered Campaign Visuals */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 relative aspect-[4/4] sm:aspect-auto sm:min-h-[380px] rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(16,16,20,0.10)] border border-white/70 bg-white">
                <Image
                  src="/orbit/orbit-04-marketing.jpg"
                  alt="Unified marketing analytics and growth dashboard"
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/88 backdrop-blur-md p-3.5 border border-white/80 shadow-sm flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64646F]">
                      Attribution Pipeline
                    </p>
                    <p className="text-sm font-medium text-[#101014]">
                      Creative → Funnel → Verified Revenue
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#DFFF80] text-[#101014] shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 flex flex-col gap-3">
                <div className="relative flex-1 min-h-[160px] rounded-[24px] overflow-hidden shadow-[0_16px_40px_rgba(16,16,20,0.08)] border border-white/70 bg-white">
                  <Image
                    src="/orbit/orbit-07-creative.jpg"
                    alt="Art-directed commercial advertising creative"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {TOUCHPOINTS.map((tp) => {
                    const Icon = tp.icon;
                    return (
                      <div
                        key={tp.title}
                        className="rounded-[18px] bg-white/82 backdrop-blur-md p-3 border border-white/70 hover:bg-white transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#6845FF] mb-1.5" />
                        <p className="text-[12px] font-medium text-[#101014] leading-tight">
                          {tp.title}
                        </p>
                        <p className="text-[10.5px] text-[#64646F] leading-snug mt-0.5">
                          {tp.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Copy Column */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#101014]/70">
              <span className="w-2 h-2 rounded-full bg-[#6845FF]" />
              02 / Marketing
            </span>

            <h2 className="font-studio font-normal text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.02] tracking-[-0.035em]">
              Attention into
              <br />
              <em className="font-editorial text-[1.08em]">revenue.</em>
            </h2>

            <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#101014]/72 max-w-[440px]">
              We connect creative campaigns, paid media, organic search and conversion optimization
              to generate measurable business growth.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
              {MARKETING_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] font-medium text-[#101014]/85 hover:text-[#6845FF] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6845FF]/70 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                href="/services/performance-marketing"
                className="group inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-[#101014] text-white text-sm font-medium hover:bg-[#6845FF] transition-colors"
              >
                <span>Explore marketing services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
