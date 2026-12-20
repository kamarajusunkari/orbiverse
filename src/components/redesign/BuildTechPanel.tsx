"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";

const TECH_SERVICES = [
  { label: "Website Design & Development", href: "/services/web-development" },
  { label: "Full-Stack Web Applications", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "UI/UX & Product Design", href: "/services/ui-ux-design" },
  { label: "AI Integration & Automation", href: "/services/ai-automation-crm" },
  { label: "CRM & API Integration", href: "/services/ai-automation-crm" },
];

export default function BuildTechPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0.6);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw = (vh - rect.top) / (vh + rect.height * 0.45);
      setRevealProgress(Math.min(1, Math.max(0, raw)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shiftDash = (1 - revealProgress) * 28;
  const shiftWire = (1 - revealProgress) * -22;

  return (
    <section
      id="technology"
      className="relative w-full py-10 sm:py-16 px-3 sm:px-6 lg:px-10 bg-[var(--bg-color)]"
    >
      <div
        ref={panelRef}
        className="relative max-w-[1600px] mx-auto rounded-[32px] sm:rounded-[48px] overflow-hidden border border-[#101014]/5 dark:border-white/10"
        style={{
          background:
            "linear-gradient(135deg, #DCEAFF 0%, #E7E3FF 52%, #DCD5FF 100%)",
        }}
      >
        <div className="p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center text-[#101014]">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#101014]/70">
              <span className="w-2 h-2 rounded-full bg-[#6845FF]" />
              01 / Technology
            </span>

            <h2 className="font-studio font-normal text-[38px] sm:text-[50px] lg:text-[60px] leading-[1.02] tracking-[-0.035em]">
              Digital products,
              <br />
              built to <em className="font-editorial text-[1.08em]">perform.</em>
            </h2>

            <p className="text-[15px] sm:text-[17px] leading-[1.6] text-[#101014]/72 max-w-[440px]">
              From the first wireframe to production-ready software, we create fast, intuitive
              digital experiences built around your business.
            </p>

            {/* Service List */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 pt-2">
              {TECH_SERVICES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2.5 text-[14px] sm:text-[15px] font-medium text-[#101014]/85 hover:text-[#6845FF] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#6845FF] shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-[#101014] text-white text-sm font-medium hover:bg-[#6845FF] transition-colors"
              >
                <span>Explore technology services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Wireframe -> Orbital Connector -> Production Dashboard Showcase */}
          <div className="lg:col-span-7 relative flex flex-col sm:flex-row items-center gap-5 lg:pl-6">
            {/* Wireframe Card */}
            <div
              className="w-full sm:w-[190px] shrink-0 rounded-[22px] bg-white/65 backdrop-blur-md border border-[#101014]/10 p-4 shadow-[0_14px_34px_rgba(16,16,20,0.06)] transition-transform duration-300"
              style={{ transform: `translate3d(0, ${shiftWire}px, 0)` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64646F]">
                  Wireframe
                </span>
                <Layers className="w-3.5 h-3.5 text-[#6845FF]" />
              </div>
              <div className="space-y-2.5">
                <div className="h-3 w-3/4 rounded bg-[#101014]/12" />
                <div className="h-14 w-full rounded-lg border border-dashed border-[#101014]/20 bg-[#F7F7F3]/70" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-9 rounded-lg bg-[#101014]/8" />
                  <div className="h-9 rounded-lg bg-[#6845FF]/15" />
                </div>
                <div className="h-2.5 w-full rounded bg-[#101014]/10" />
                <div className="h-2.5 w-2/3 rounded bg-[#101014]/10" />
              </div>
            </div>

            {/* Animated Orbital Connector */}
            <div className="hidden sm:flex flex-col items-center justify-center shrink-0">
              <svg width="46" height="24" viewBox="0 0 46 24" fill="none" aria-hidden="true">
                <path
                  d="M2 12C14 2, 32 22, 44 12"
                  stroke="#6845FF"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                />
                <path d="M39 7L44 12L39 17" stroke="#6845FF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Finished Production Product Showcase extending softly */}
            <div
              className="relative flex-1 w-full rounded-[28px] bg-white p-3 sm:p-4 shadow-[0_30px_80px_rgba(16,16,20,0.12)] border border-white/80 transition-transform duration-300"
              style={{ transform: `translate3d(0, ${shiftDash}px, 0)` }}
            >
              <div className="flex items-center justify-between px-2 pb-3 border-b border-[#101014]/8">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCD5FF]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DCEAFF]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D8F5E9]" />
                </div>
                <span className="font-mono-tech text-[10px] text-[#64646F]">
                  production · core web vitals 99
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#6845FF]" />
              </div>

              <div className="grid grid-cols-12 gap-3 pt-3">
                <div className="col-span-8 relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#F7F7F3]">
                  <Image
                    src="/orbit/orbit-01-web.jpg"
                    alt="Production web application interface"
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-4 relative aspect-[3/4] rounded-[18px] overflow-hidden bg-[#EFEEF8] shadow-md">
                  <Image
                    src="/orbit/orbit-02-mobile.jpg"
                    alt="Companion mobile product interface"
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Clean live capability strip */}
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { k: "Architecture", v: "Next.js + Edge" },
                  { k: "Design System", v: "Accessible UI" },
                  { k: "Telemetry", v: "CAPI + GA4" },
                ].map((m) => (
                  <div key={m.k} className="rounded-xl bg-[#F7F7F3] px-3 py-2">
                    <p className="font-mono-tech text-[9px] uppercase text-[#64646F]">{m.k}</p>
                    <p className="text-[11px] sm:text-xs font-medium text-[#101014] truncate mt-0.5">
                      {m.v}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
