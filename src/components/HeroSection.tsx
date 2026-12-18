"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { openCtaModal } from "@/components/CtaModal";

const BRAND_LETTERS = ["O", "R", "B", "I", "V", "E", "R", "S", "E"];

export default function HeroSection() {
  const [revealPhase, setRevealPhase] = useState<
    "letters" | "moveToTop" | "done"
  >("letters");

  const textContainerRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);

  // Parallax scroll effect: sticky hero background stays pinned, text drifts and slowly fades off as next section slides over
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const maxRange = (window.innerHeight || 800) * 0.75;
          const p = Math.min(1, Math.max(0, scrollY / maxRange));

          // Hero text drifts upwards and slowly fades off cleanly to 0
          if (textContainerRef.current) {
            const translateY = scrollY * 0.28;
            const opacity = Math.max(0, 1 - p * 1.2);
            textContainerRef.current.style.transform = `translate3d(0, ${translateY}px, 0)`;
            textContainerRef.current.style.opacity = `${opacity}`;
          }

          // Celestial background stays sticky with gentle depth drift
          if (bgImageRef.current) {
            const bgTranslateY = scrollY * 0.12;
            bgImageRef.current.style.transform = `translate3d(0, ${bgTranslateY}px, 0)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Synchronized two-stage reveal (slow, graceful glide):
  // 1) Letters slide into place at center (~0 - 1700ms)
  // 2) Wordmark panel moves slowly up while Hero section rises smoothly to top: 0 (~1700 - 4150ms)
  useEffect(() => {
    const moveTimer = setTimeout(() => {
      setRevealPhase("moveToTop");
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("orbiverse:intro-ready"));
        window.dispatchEvent(new CustomEvent("orbiverse:logo-settled"));
        document.body.classList.add("intro-ready");
        document.body.classList.add("preload-complete");
      }
    }, 1700);

    const doneTimer = setTimeout(() => {
      setRevealPhase("done");
    }, 4150);

    return () => {
      clearTimeout(moveTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  return (
    <>
      {/* ==================================================================== */}
      {/* 1. INTRO WORDMARK PANEL (MOVES UP AS HERO RISES BELOW IT TO TOP 0)   */}
      {/* ==================================================================== */}
      {revealPhase !== "done" && (
        <div
          aria-label="Orbiverse Intro Reveal"
          className={`fixed inset-0 z-50 bg-white flex items-center justify-center overflow-hidden pointer-events-none transition-transform duration-[2400ms] ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${revealPhase === "moveToTop" ? "-translate-y-full" : "translate-y-0"
            }`}
        >
          <div className="absolute w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full bg-[#B0E0E6]/30 blur-[120px]" />

          <div className="relative z-10 w-full px-[10px] sm:px-[30px] flex items-center justify-center">
            <div
              className="w-full flex items-center justify-center overflow-hidden py-2"
              aria-label="ORBIVERSE"
            >
              {BRAND_LETTERS.map((letter, idx) => (
                <span
                  key={`${letter}-${idx}`}
                  style={{ animationDelay: `${120 + idx * 75}ms` }}
                  className="inline-block font-heading font-black leading-none tracking-[-0.02em] text-[15.5vw] sm:text-[15vw] lg:text-[15.2vw] text-[#101063] animate-letter-slide-in opacity-0 select-none"
                >
                  {letter}
                </span>
              ))}
            </div>
          </div>

          <style jsx>{`
            @keyframes letterSlideIn {
              0% {
                opacity: 0;
                transform: translate3d(0, 115%, 0);
              }
              100% {
                opacity: 1;
                transform: translate3d(0, 0, 0);
              }
            }
            .animate-letter-slide-in {
              animation: letterSlideIn 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
            }
          `}</style>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 2. STICKY HERO SECTION (ATTACHED BELOW INTRO, RISES TO TOP 0)        */}
      {/* ==================================================================== */}
      <section
        id="hero"
        className={`sticky top-0 z-0 w-full h-[100dvh] min-h-[640px] flex items-center justify-center bg-white overflow-hidden transition-transform duration-[2400ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${revealPhase === "letters"
            ? "translate-y-[100dvh] will-change-transform"
            : revealPhase === "moveToTop"
              ? "translate-y-0 will-change-transform"
              : ""
          }`}
      >
        {/* CELESTIAL BACKGROUND BANNER */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
          <div
            ref={bgImageRef}
            className="relative w-full h-full animate-celestial-drift origin-bottom will-change-transform"
          >
            <Image
              src="/2d9b0edc-3651-4bae-b2e7-1d024722e466.webp"
              alt="Orbiverse Celestial Orbit Banner"
              fill
              priority
              quality={95}
              className="object-cover object-bottom md:object-[center_bottom] filter brightness-[1.03] contrast-[1.01]"
            />
          </div>

          {/* Luminous light atmosphere in upper center for crisp headline & description legibility */}
          <div className="absolute inset-0 bg-radial-[circle_at_50%_40%] from-white/95 via-white/70 to-transparent pointer-events-none" />

          {/* Top fade for navbar integration */}
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white/90 via-white/50 to-transparent" />

          {/* Bottom Seamless Blend */}
          <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white via-white/70 to-transparent" />
        </div>

        {/* HERO CONTENT (PERFECTLY CENTERED ON MOBILE & DESKTOP) */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 md:pt-32 pb-12 sm:pb-16 flex flex-col items-center justify-center text-center">
          <div
            ref={textContainerRef}
            className="w-full max-w-4xl lg:max-w-5xl flex flex-col items-center justify-center text-center mx-auto will-change-transform"
          >
            {/* BADGE: ● Performance-led growth agency */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-300 bg-white/80 text-[13px] sm:text-[13.5px] font-semibold text-slate-700 mb-5 sm:mb-7 animate-fade-in-up backdrop-blur-md shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#101063]" />
              <span>Performance-led growth agency</span>
            </div>

            {/* HEADLINE: IMPACTFUL BIG SIZE ON MOBILE (36px-40px), 100% DEAD CENTERED */}
            <h1 className="font-heading font-black tracking-[-0.035em] leading-[1.1] sm:leading-[1.04] text-[36px] xs:text-[40px] sm:text-[48px] md:text-[58px] lg:text-[70px] mb-6 sm:mb-8 animate-title-rise w-full text-center flex flex-col items-center justify-center px-1">
              <span className="block text-center text-slate-950 mx-auto w-full">
                Your marketing is drifting.
              </span>
              <span className="inline-flex items-center justify-center flex-wrap sm:flex-nowrap gap-x-2 text-[#101063] mt-1.5 sm:mt-2.5 text-center mx-auto">
                <span>We bring it into </span>
                <span className="relative inline-block">
                  <span className="relative z-10">orbit.</span>

                  {/* REAL CELESTIAL ORBIT ANIMATION */}
                  <svg
                    viewBox="0 0 260 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute -top-3.5 -bottom-3.5 -left-3 -right-3 sm:-top-4 sm:-bottom-4 sm:-left-4 sm:-right-4 w-[calc(100%+24px)] sm:w-[calc(100%+32px)] h-[calc(100%+28px)] sm:h-[calc(100%+32px)] pointer-events-none -rotate-2 overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="orbitTrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#101063" stopOpacity="0.85" />
                        <stop offset="35%" stopColor="#2563eb" stopOpacity="0.45" />
                        <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.6" />
                      </linearGradient>

                      <filter id="satelliteGlow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3.5" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* 1. Base Elliptical Orbit Track */}
                    <path
                      d="M 236 50 C 236 74 186 92 125 92 C 60 92 14 74 14 50 C 14 26 62 8 125 8 C 188 8 234 26 235 48"
                      stroke="url(#orbitTrackGrad)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-80"
                    />

                    {/* 2. Fast Celestial Energy Beam flowing along track */}
                    <path
                      d="M 236 50 C 236 74 186 92 125 92 C 60 92 14 74 14 50 C 14 26 62 8 125 8 C 188 8 234 26 235 48"
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="50 440"
                      className="animate-orbit-beam"
                    />

                    {/* 3. Trailing Particle 2 */}
                    <g>
                      <animateMotion
                        dur="3.8s"
                        begin="-0.22s"
                        repeatCount="indefinite"
                        rotate="auto"
                        path="M 236 50 C 236 74 186 92 125 92 C 60 92 14 74 14 50 C 14 26 62 8 125 8 C 188 8 234 26 235 48"
                      />
                      <circle r="1.8" fill="#60a5fa" opacity="0.45" />
                    </g>

                    {/* 4. Trailing Particle 1 */}
                    <g>
                      <animateMotion
                        dur="3.8s"
                        begin="-0.1s"
                        repeatCount="indefinite"
                        rotate="auto"
                        path="M 236 50 C 236 74 186 92 125 92 C 60 92 14 74 14 50 C 14 26 62 8 125 8 C 188 8 234 26 235 48"
                      />
                      <circle r="2.8" fill="#2563eb" opacity="0.75" />
                    </g>

                    {/* 5. Main Orbiting Satellite / Planet with radiant glow */}
                    <g>
                      <animateMotion
                        dur="3.8s"
                        repeatCount="indefinite"
                        rotate="auto"
                        path="M 236 50 C 236 74 186 92 125 92 C 60 92 14 74 14 50 C 14 26 62 8 125 8 C 188 8 234 26 235 48"
                      />
                      <circle r="10" fill="#93c5fd" opacity="0.35" filter="url(#satelliteGlow)" />
                      <circle r="4.6" fill="#101063" />
                      <circle r="2.2" fill="#ffffff" />
                    </g>
                  </svg>
                </span>
              </span>
            </h1>

            {/* BODY TEXT, CENTERED (HIGH-CONTRAST & PROPERLY VISIBLE) */}
            <p className="text-base sm:text-lg md:text-xl text-slate-800 font-medium leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10 text-center drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
              Your ads, SEO and social each report a win, but sales stay flat.{" "}
              <br className="hidden sm:inline" />
              We run every channel as one team, measured on one number:{" "}
              <strong className="font-extrabold text-slate-950 underline decoration-[#101063]/40 decoration-2 underline-offset-4">
                your revenue.
              </strong>
            </p>

            {/* CTAS: OPENS POPUP FOR AUDIT */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mx-auto">
              <button
                type="button"
                onClick={() => openCtaModal("Hero")}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-[#101063] hover:bg-[#0b0b47] text-white font-bold text-[15.5px] sm:text-base shadow-[0_4px_16px_rgba(16,27,150,0.25)] hover:shadow-[0_6px_22px_rgba(16,27,150,0.35)] transition-all duration-200 active:scale-[0.99] cursor-pointer"
              >
                Get your free Drift Audit
              </button>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-slate-800 font-semibold text-[15.5px] sm:text-base hover:text-[#101063] transition-colors group cursor-pointer px-3 py-2"
              >
                <span>See how it works</span>
                <span className="group-hover:translate-y-0.5 transition-transform text-lg">
                  &darr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
