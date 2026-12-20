"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const METHOD_SLIDES = [
  {
    number: "01",
    phase: "Discover",
    bg: "#EAE5FF",
    headlineStart: "Find the",
    headlineItalic: "opportunity.",
    desc: "We study your business, customers, technology and marketing to identify what is holding growth back.",
    chips: ["Account Audit", "Tracking Check", "User Research", "Funnel Map"],
    image: "/orbit/orbit-08-seo.jpg",
    alt: "Discovery research and search opportunity visualization",
    rotZ: -3.5,
  },
  {
    number: "02",
    phase: "Design",
    bg: "#FCE7D9",
    headlineStart: "Shape the",
    headlineItalic: "experience.",
    desc: "We turn insights into a clear strategy, compelling creative and intuitive digital experiences.",
    chips: ["Brand Strategy", "UI/UX System", "Creative Direction", "Prototyping"],
    image: "/orbit/orbit-06-uiux.jpg",
    alt: "Design system and creative direction components",
    rotZ: 3.5,
  },
  {
    number: "03",
    phase: "Build",
    bg: "#DCEAFF",
    headlineStart: "Bring it to",
    headlineItalic: "life.",
    desc: "Our engineers and marketers build the product, connect the systems and prepare campaigns for launch.",
    chips: ["Next.js & Apps", "CRM & API Sync", "Server-Side CAPI", "Ad Architecture"],
    image: "/orbit/orbit-01-web.jpg",
    alt: "Production website and connected engineering build",
    rotZ: -3,
  },
  {
    number: "04",
    phase: "Scale",
    bg: "#D8F5E9",
    headlineStart: "Grow with",
    headlineItalic: "purpose.",
    desc: "We measure performance, test new ideas and improve the customer journey as your business grows.",
    chips: ["Paid Scaling", "CRO Testing", "Lifecycle Flows", "Revenue Reporting"],
    image: "/orbit/orbit-04-marketing.jpg",
    alt: "Scaling performance dashboards and growth insights",
    rotZ: 0,
  },
];

export default function OrbitMethodSlides() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Cinematic 3D pinned card stacking on tablet/desktop
      mm.add("(min-width: 768px)", () => {
        const slides = gsap.utils.toArray<HTMLElement>(".orbit-method-slide");
        slides.forEach((slide, idx) => {
          if (idx === slides.length - 1) return;
          const card = slide.querySelector<HTMLElement>(".orbit-method-card");
          if (!card) return;

          ScrollTrigger.create({
            trigger: slide,
            start: "top top",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
            scrub: 0.6,
            onUpdate: (self) => {
              const p = self.progress;
              const targetRotZ = METHOD_SLIDES[idx].rotZ * p;
              gsap.set(card, {
                scale: 1 - p * 0.28,
                rotateX: p * 34,
                rotateZ: targetRotZ,
                opacity: 1 - p * 0.65,
                transformOrigin: "center top",
              });
            },
          });
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="relative w-full bg-[var(--bg-color)]"
      style={{ perspective: "1400px" }}
    >
      {/* Section Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6845FF] dark:text-[#C8BBFF]">
            The Orbit Method
          </span>
          <h2 className="font-studio font-normal text-[36px] sm:text-[50px] leading-[1.04] tracking-[-0.035em] text-[var(--text-main)] mt-2">
            Four deliberate <em className="font-editorial text-[1.08em]">phases.</em>
          </h2>
        </div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Scroll to step through 01 → 04
        </p>
      </div>

      {/* Slides */}
      <div className="relative">
        {METHOD_SLIDES.map((slide) => (
          <div
            key={slide.number}
            className="orbit-method-slide relative w-full md:min-h-[100svh] flex items-center justify-center px-3 sm:px-6 lg:px-10 py-6 md:py-10"
            style={{ zIndex: Number(slide.number) }}
          >
            <div
              className="orbit-method-card w-full max-w-[1520px] min-h-[520px] md:min-h-[78svh] rounded-[32px] sm:rounded-[48px] p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-[#101014] border border-black/5 shadow-[0_24px_70px_rgba(16,16,20,0.08)]"
              style={{
                backgroundColor: slide.bg,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Left Text */}
              <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                <div className="flex items-center gap-4">
                  <span className="font-studio text-5xl sm:text-7xl font-normal tracking-tighter text-[#101014]/25 tabular-nums leading-none">
                    {slide.number}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-white/70 text-[#101014]">
                    {slide.phase}
                  </span>
                </div>

                <h3 className="font-studio font-normal text-[38px] sm:text-[56px] lg:text-[68px] leading-[1.0] tracking-[-0.04em]">
                  {slide.headlineStart}{" "}
                  <em className="font-editorial text-[1.08em]">{slide.headlineItalic}</em>
                </h3>

                <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#101014]/72 max-w-[460px]">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {slide.chips.map((chip) => (
                    <span
                      key={chip}
                      className="font-mono-tech text-[11px] uppercase tracking-[0.06em] px-3.5 py-1.5 rounded-full bg-white/65 border border-[#101014]/10 text-[#101014]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Visual */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-[460px] aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/4.2] rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(16,16,20,0.12)] border border-white/80 bg-white">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
