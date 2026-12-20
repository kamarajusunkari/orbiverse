"use client";

import React, { useEffect, useRef } from "react";
import { openCtaModal } from "./CtaModal";

const HERO_VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("orbiverse:intro-ready"));
    window.dispatchEvent(new CustomEvent("orbiverse:logo-settled"));

    const video = videoRef.current;
    const cleanups: Array<() => void> = [];

    if (video) {
      // Ensure HTML attributes exist before playback attempts (iOS Safari/Android Chrome autoplay policy)
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");

      const attemptPlay = () => {
        if (!video) return;
        video.muted = true;
        const p = video.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      };

      attemptPlay();
      video.addEventListener("loadeddata", attemptPlay);
      video.addEventListener("canplay", attemptPlay);
      window.addEventListener("touchstart", attemptPlay, { passive: true, once: true });
      window.addEventListener("pointerdown", attemptPlay, { passive: true, once: true });

      cleanups.push(() => {
        video.removeEventListener("loadeddata", attemptPlay);
        video.removeEventListener("canplay", attemptPlay);
        window.removeEventListener("touchstart", attemptPlay);
        window.removeEventListener("pointerdown", attemptPlay);
      });
    }

    const root = sectionRef.current;
    if (!root) {
      return () => {
        cleanups.forEach((fn) => fn());
      };
    }

    const appearEls = Array.from(root.querySelectorAll<HTMLElement>(".hero-appear"));

    appearEls.forEach((el) => {
      const onEnd = () => el.classList.add("is-in");
      el.addEventListener("animationend", onEnd, { once: true });
      cleanups.push(() => el.removeEventListener("animationend", onEnd));
    });

    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        appearEls.forEach((el) => {
          const anims = typeof el.getAnimations === "function" ? el.getAnimations() : [];
          const active = anims.some(
            (a) => a.playState === "running" || a.playState === "finished"
          );
          if (!active) {
            el.classList.add("is-in");
          }
        });
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero-vesper-root sticky top-0 z-0 w-full h-[700px] flex flex-col justify-between overflow-hidden bg-white text-[#101063] select-none"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 25%, rgba(176, 224, 230, 0.35) 0%, rgba(255, 255, 255, 0.96) 62%, #ffffff 100%)",
        color: "#101063",
      }}
    >
      {/* SVG ColorMatrix filter: maps dark video background -> pure #ffffff and bright motion -> vivid sky blue (#1fadfa) with zero grey */}
      <svg
        className="pointer-events-none fixed -left-[9999px] top-0 w-px h-px opacity-0"
        aria-hidden="true"
      >
        <defs>
          <filter id="hero-sky-blue" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="-0.187 -0.629 -0.064 0 1 -0.068 -0.229 -0.023 0 1 -0.004 -0.014 -0.002 0 1 0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* White & Sky-Blue animated background */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-white">
        {/* Always-visible GPU-accelerated sky-blue drifting glow & orbital rings (instant on mobile & desktop, never blank) */}
        <div
          className="hero-sky-orb-a absolute -top-24 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(176,224,230,0.28) 42%, rgba(255,255,255,0) 72%)",
          }}
        />
        <div
          className="hero-sky-orb-b absolute -bottom-28 -right-24 w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(14,165,233,0.34) 0%, rgba(125,211,252,0.24) 45%, rgba(255,255,255,0) 74%)",
          }}
        />

        {/* Rotating sky-blue orbital arcs (crisp geometric motion on mobile) */}
        <div
          className="hero-orbit-ring-slow md:hidden absolute top-1/2 left-1/2 w-[360px] h-[360px] rounded-full border border-[#38bdf8]/35"
          style={{
            boxShadow: "0 0 60px rgba(56,189,248,0.20), inset 0 0 40px rgba(176,224,230,0.18)",
          }}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#38bdf8] shadow-[0_0_16px_rgba(56,189,248,0.9)]" />
        </div>
        <div
          className="hero-orbit-ring-rev md:hidden absolute top-1/2 left-1/2 w-[500px] h-[500px] rounded-full border border-dashed border-[#0ea5e9]/25"
        >
          <span className="absolute bottom-6 right-16 w-2.5 h-2.5 rounded-full bg-[#7dd3fc] shadow-[0_0_14px_rgba(125,211,252,0.9)]" />
        </div>

        {/* Desktop video layer with SVG feColorMatrix sky-blue colorization */}
        <div
          className="hidden md:block absolute inset-0"
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            preload="auto"
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-85"
            style={{
              filter: "url(#hero-sky-blue)",
              WebkitFilter: "url(#hero-sky-blue)",
            }}
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
          </video>
        </div>

        {/* Soft white radial wash around edges so text stays crisp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 85% 75% at 50% 45%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.48) 100%)",
          }}
        />
      </div>

      {/* Top spacer for fixed site Navbar */}
      <div className="relative z-10 h-20 sm:h-24 shrink-0" aria-hidden="true" />

      {/* Hero Copy: vertically centered on mobile, bottom-centered on md+ */}
      <div className="relative z-10 flex-1 flex items-center md:items-end justify-center px-4 sm:px-6 pb-8 md:pb-12 lg:pb-14 min-h-0">
        <div className="flex flex-col items-center text-center max-w-[900px] 2xl:max-w-[980px] w-full">
          {/* Two-line masked H1 */}
          <h1 className="flex flex-col items-center text-center text-[#0f172a] font-semibold tracking-[-0.045em] leading-[1.12] text-[30px] sm:text-[42px] md:text-[48px] xl:text-[54px] 2xl:text-[62px]">
            <span
              className="hero-appear hero-appear--mask block overflow-hidden px-[0.12em] pt-[0.06em] pb-[0.1em]"
              style={{ ["--d" as string]: "0.10s" }}
            >
              Your marketing is drifting.
            </span>
            <span
              className="hero-appear hero-appear--mask block overflow-hidden px-[0.12em] pt-[0.06em] pb-[0.14em]"
              style={{ ["--d" as string]: "0.16s" }}
            >
              We bring it{" "}
              <em className="hero-vesper-em">into orbit.</em>
            </span>
          </h1>

          {/* Lede */}
          <p
            className="hero-appear hero-appear--soft max-w-[470px] 2xl:max-w-[540px] mt-4 sm:mt-[18px] text-[#475569] text-[14.5px] sm:text-[16px] 2xl:text-[18px] font-normal leading-[1.55] tracking-[-0.015em]"
            style={{
              ["--d" as string]: "0.22s",
              animationDuration: "0.55s",
            }}
          >
            Your ads, SEO and social each report a win, but sales stay flat. We run every
            channel as one team, measured on one number:{" "}
            <strong className="font-semibold text-[#101063]">your revenue.</strong>
          </p>

          {/* Actions: always single line on mobile & desktop */}
          <div className="mt-6 sm:mt-[26px] flex flex-row flex-nowrap items-center justify-center gap-2 sm:gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => openCtaModal("Hero")}
              className="hero-appear hero-appear--btn hero-btn-glass hero-btn-solid shrink-0 h-[42px] 2xl:h-[48px] px-3.5 sm:px-[18px] text-[12.5px] sm:text-[13.5px] 2xl:text-[15px]"
              style={{ ["--d" as string]: "0.28s" }}
            >
              Get your free Drift Audit
            </button>

            <a
              href="#about"
              className="hero-appear hero-appear--side hero-btn-glass hero-btn-ghost shrink-0 h-[42px] 2xl:h-[48px] px-3.5 sm:px-[18px] text-[12.5px] sm:text-[13.5px] 2xl:text-[15px]"
              style={{ ["--d" as string]: "0.34s" }}
            >
              See how it works
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 3-Stat Footer Bar (hidden on mobile) */}
      <footer className="relative z-10 hidden md:flex w-full flex-row items-center justify-between gap-6 px-9 lg:px-[72px] pb-7 text-[#1e293b]">
        {/* Stat 1: Dual-pill workflow icon */}
        <div
          className="hero-appear hero-appear--stat inline-flex items-center gap-[14px] text-[14.5px] sm:text-[13.5px] 2xl:text-[15px] font-medium tracking-[-0.015em] md:whitespace-nowrap"
          style={{ ["--d" as string]: "0.36s" }}
        >
          <svg
            className="w-5 h-5 2xl:w-[22px] 2xl:h-[22px] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="orbStatPillA" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#101063" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#B0E0E6" stopOpacity="0.85" />
              </linearGradient>
              <linearGradient id="orbStatPillB" x1="3" y1="2" x2="14" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B0E0E6" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#101063" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <rect x="3.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#orbStatPillA)" />
            <rect x="13.4" y="2.6" width="7.2" height="18.8" rx="3.6" fill="url(#orbStatPillB)" />
            <rect x="9.2" y="10.9" width="5.6" height="2.2" rx="1.1" fill="#101063" />
          </svg>
          <span>Brand, SEO &amp; paid ads unified</span>
        </div>

        {/* Stat 2: Brand blue rounded tile */}
        <div
          className="hero-appear hero-appear--stat inline-flex items-center gap-[14px] text-[14.5px] sm:text-[13.5px] 2xl:text-[15px] font-medium tracking-[-0.015em] md:whitespace-nowrap"
          style={{ ["--d" as string]: "0.42s" }}
        >
          <svg
            className="w-5 h-5 2xl:w-[22px] 2xl:h-[22px] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#101063" />
            <path
              d="M12 7.1v7.4M8.15 12.35L12 16.2l3.85-3.85"
              stroke="#B0E0E6"
              strokeWidth="1.85"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>92% reduction in wasted ad spend</span>
        </div>

        {/* Stat 3: Three avatars in brand palette */}
        <div
          className="hero-appear hero-appear--stat inline-flex items-center gap-[14px] text-[14.5px] sm:text-[13.5px] 2xl:text-[15px] font-medium tracking-[-0.015em] md:whitespace-nowrap"
          style={{ ["--d" as string]: "0.48s" }}
        >
          <svg
            className="w-[38px] h-[21px] 2xl:w-[45px] 2xl:h-[24px] shrink-0"
            viewBox="0 0 40 22"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="10.2" cy="11" r="9.2" fill="#101063" />
            <polygon points="6.6,9.2 8.2,6.4 9.8,9.2" fill="#ffffff" />
            <polygon points="10.6,9.2 12.2,6.4 13.8,9.2" fill="#ffffff" />
            <ellipse cx="10.2" cy="12.1" rx="4.15" ry="3.7" fill="#ffffff" />
            <circle cx="8.8" cy="11.6" r="0.7" fill="#101063" />
            <circle cx="11.6" cy="11.6" r="0.7" fill="#101063" />

            <circle cx="20.2" cy="11" r="9.2" fill="#B0E0E6" />
            <circle cx="18.1" cy="10.1" r="1.7" fill="#101063" />
            <circle cx="22.3" cy="10.1" r="1.7" fill="#101063" />
            <ellipse cx="20.2" cy="12.2" rx="1.1" ry="0.7" fill="#101063" />
            <path
              d="M18.3 13.9c.6.85 1.3 1.25 1.9 1.25s1.3-.4 1.9-1.25"
              stroke="#101063"
              strokeWidth="1.2"
              strokeLinecap="round"
            />

            <circle cx="30.2" cy="11" r="9.2" fill="#101063" />
            <text
              x="30.2"
              y="15.1"
              textAnchor="middle"
              fill="#B0E0E6"
              fontFamily="Inter, system-ui, sans-serif"
              fontWeight="700"
              fontSize="12.5"
            >
              o
            </text>
          </svg>
          <span>180+ growth campaigns launched</span>
        </div>
      </footer>
    </section>
  );
}
