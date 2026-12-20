"use client";

import React, { useState } from "react";
import "./orbit-stage.css";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { openCtaModal } from "@/components/CtaModal";

const ORBIT_CARDS = [
  {
    index: "01",
    label: "Web Development",
    href: "/services/web-development",
    src: "/orbit/orbit-01-web.jpg",
    alt: "Minimalist brushed silver laptop displaying a modern web interface",
    angle: 0,
  },
  {
    index: "02",
    label: "Mobile Applications",
    href: "/services",
    src: "/orbit/orbit-02-mobile.jpg",
    alt: "Sleek titanium smartphone floating above frosted acrylic pedestal",
    angle: 45,
  },
  {
    index: "03",
    label: "AI & Automation",
    href: "/services/ai-automation-crm",
    src: "/orbit/orbit-03-ai.jpg",
    alt: "Translucent glass and chrome orbital AI sculpture",
    angle: 90,
  },
  {
    index: "04",
    label: "Performance Marketing",
    href: "/services/performance-marketing",
    src: "/orbit/orbit-04-marketing.jpg",
    alt: "Frosted glass analytics prism with upward violet and lime curves",
    angle: 135,
  },
  {
    index: "05",
    label: "Brand Identity",
    href: "/services/branding-creative",
    src: "/orbit/orbit-05-brand.jpg",
    alt: "Art-directed brand stationery and embossed cotton cards",
    angle: 180,
  },
  {
    index: "06",
    label: "UI/UX Design",
    href: "/services/ui-ux-design",
    src: "/orbit/orbit-06-uiux.jpg",
    alt: "Isometric frosted acrylic UI design system components",
    angle: 225,
  },
  {
    index: "07",
    label: "Creative Advertising",
    href: "/services/branding-creative",
    src: "/orbit/orbit-07-creative.jpg",
    alt: "Sculptural commercial campaign still life with chrome ring and prism",
    angle: 270,
  },
  {
    index: "08",
    label: "SEO & Analytics",
    href: "/services/seo",
    src: "/orbit/orbit-08-seo.jpg",
    alt: "Ascending optical crystal bars representing search clarity and growth",
    angle: 315,
  },
];

const SERVICE_CHIPS = [
  "Web Development",
  "AI Automation",
  "Performance Marketing",
  "UI/UX Design",
  "SEO & AEO",
  "Brand Strategy",
  "Mobile Apps",
  "Paid Advertising",
  "Conversion Optimization",
  "Creative Production",
  "Analytics",
  "E-commerce",
];

export default function OrbitHeroStage() {
  const [paused, setPaused] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const handleScrollTo = (href: string) => {
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] overflow-hidden bg-[var(--bg-color)] text-[var(--text-main)] flex flex-col justify-between pt-24 pb-6 px-4 sm:px-6 lg:px-10"
    >
      {/* Soft editorial radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 48%, rgba(220,213,255,0.45) 0%, rgba(220,234,255,0.18) 45%, rgba(247,247,243,0) 75%)",
        }}
      />

      {/* Right-Side Vertical Service Chips (Desktop) */}
      <div
        aria-label="Capabilities"
        className="hidden lg:flex flex-col absolute right-8 top-1/2 -translate-y-1/2 z-20 h-[390px] w-[230px] overflow-hidden pointer-events-auto"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
        }}
      >
        <div className="animate-chip-marquee-y flex flex-col gap-2.5 items-end">
          {[...SERVICE_CHIPS, ...SERVICE_CHIPS].map((chip, i) => (
            <span
              key={`${chip}-${i}`}
              className="font-mono-tech text-[11px] uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-color)]/80 backdrop-blur-sm text-[var(--text-muted)] hover:border-[#6845FF] hover:text-[#6845FF] transition-colors whitespace-nowrap"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      {/* Main Orbital Stage */}
      <div className="relative flex-1 flex items-center justify-center orbit-stage">
        {/* Thin subtle orbital guide ring */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-color)] pointer-events-none"
          style={{
            width: "calc(2 * var(--orbit-r))",
            height: "calc(2 * var(--orbit-r))",
            ["--orbit-r" as string]: "var(--radius)",
          }}
        />

        {/* Rotating 8-card Orbit Wheel */}
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
            paused ? "orbit-paused" : hoveredIdx !== null ? "orbit-paused" : ""
          }`}
          style={{
            ["--orbit-r" as string]: "var(--radius)",
            ["--card-w" as string]: "calc(var(--orbit-r) * .39)",
            ["--card-h" as string]: "calc(var(--orbit-r) * .47)",
          }}
        >
          <div className="orbit-wheel relative w-0 h-0">
            {ORBIT_CARDS.map((card, idx) => {
              const rad = (card.angle * Math.PI) / 180;
              const isHovered = hoveredIdx === idx;
              const cardInner = (
                <div
                  className={`relative overflow-hidden bg-[var(--surface)] border border-white/60 dark:border-white/10 shadow-[0_6px_18px_rgba(16,16,20,0.06)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isHovered ? "scale-110 z-30 shadow-[0_22px_50px_rgba(104,69,255,0.22)]" : "scale-100"
                  }`}
                  style={{
                    width: "var(--card-w)",
                    height: "var(--card-h)",
                    borderRadius: "clamp(12px, calc(var(--card-w) * 0.18), 22px)",
                  }}
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="140px"
                    className="object-cover"
                    priority={idx < 4}
                  />
                  {/* Hover Service Label Reveal */}
                  <div
                    className={`hidden sm:flex absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#101014]/20 to-transparent flex-col justify-end p-2.5 transition-opacity duration-250 ${
                      isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span className="font-mono-tech text-[9px] text-[#DCD5FF] leading-none">
                      {card.index}
                    </span>
                    <span className="text-[11px] font-medium text-white leading-tight mt-0.5 flex items-center justify-between gap-1">
                      <span className="break-words min-w-0">{card.label}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0" />
                    </span>
                  </div>
                </div>
              );

              return (
                <div
                  key={card.index}
                  className="absolute top-0 left-0 pointer-events-auto"
                  style={{
                    transform: `translate(-50%, -50%) translate(calc(${Math.cos(rad).toFixed(4)} * var(--orbit-r)), calc(${Math.sin(rad).toFixed(4)} * var(--orbit-r)))`,
                  }}
                  onFocus={() => setHoveredIdx(idx)} onBlur={() => setHoveredIdx(null)} onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <div className="orbit-counter">
                    {card.href.startsWith("#") ? (
                      <button
                        type="button"
                        onClick={() => handleScrollTo(card.href)}
                        aria-label={`Explore ${card.label}`}
                        className="block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6845FF] rounded-[18px]"
                      >
                        {cardInner}
                      </button>
                    ) : (
                      <Link
                        href={card.href}
                        aria-label={`Explore ${card.label}`}
                        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6845FF] rounded-[18px]"
                      >
                        {cardInner}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Editorial Headline & Primary CTA */}
        <div className="orbit-copy relative z-10 flex flex-col items-center text-center">
          <h1 className="font-studio font-normal text-[40px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.04em] text-[var(--text-main)]">
            <span className="block">
              <span className="hero-word-reveal" style={{ ["--wd" as string]: "0.08s" }}>
                We
              </span>{" "}
              <span className="hero-word-reveal" style={{ ["--wd" as string]: "0.18s" }}>
                build.
              </span>
            </span>
            <span className="block mt-1">
              <span className="hero-word-reveal" style={{ ["--wd" as string]: "0.30s" }}>
                You
              </span>{" "}
              <em
                className="font-editorial hero-word-reveal font-normal tracking-[-0.02em]"
                style={{ ["--wd" as string]: "0.42s", fontSize: "1.08em" }}
              >
                grow.
              </em>
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 text-[14px] sm:text-[16px] leading-[1.5] text-[var(--text-muted)] max-w-[300px] sm:max-w-[360px]">
            <span className="sm:hidden">Technology &amp; marketing</span><span className="hidden sm:inline">Technology, design and marketing.
            <br />
            Working in one orbit.</span>
          </p>

          <div className="orbit-actions flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openCtaModal("Hero")}
              className="group inline-flex items-center gap-2 h-[44px] sm:h-[48px] px-5 sm:px-6 rounded-full bg-[#101014] dark:bg-[#F7F7FA] text-[#F7F7FA] dark:text-[#101014] text-sm font-medium tracking-tight hover:bg-[#6845FF] dark:hover:bg-[#947AFF] dark:hover:text-white transition-all duration-300 shadow-[0_12px_28px_rgba(16,16,20,0.14)] cursor-pointer active:scale-[0.98]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume orbit animation" : "Pause orbit animation"}
              title={paused ? "Play orbit" : "Pause orbit"}
              className="inline-flex items-center justify-center w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-full border border-[var(--border-color)] bg-[var(--bg-color)]/85 backdrop-blur-sm text-[var(--text-main)] hover:border-[#6845FF] hover:text-[#6845FF] transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4 ml-0.5" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Horizontal Service Chips Marquee */}
      <div
        className="lg:hidden relative z-10 w-full overflow-hidden mb-5"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="animate-logo-marquee-x flex items-center gap-2 w-max">
          {[...SERVICE_CHIPS, ...SERVICE_CHIPS].map((chip, i) => (
            <span
              key={`mob-${chip}-${i}`}
              className="font-mono-tech text-[10px] uppercase tracking-[0.06em] px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-color)]/80 text-[var(--text-muted)] whitespace-nowrap"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="relative z-10 max-w-[1680px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] sm:text-[13px] text-[var(--text-muted)]">
        <div className="text-center sm:text-left leading-tight">
          <p className="text-[var(--text-main)] font-medium">Based in Hyderabad, India</p>
          <p>Working worldwide.</p>
        </div>

        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em]">
          &copy; Orbiverse 2026
        </p>

        <button
          type="button"
          onClick={() => handleScrollTo("#about")}
          className="hidden sm:inline-flex items-center gap-1.5 text-[var(--text-main)] hover:text-[#6845FF] transition-colors cursor-pointer"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
}
