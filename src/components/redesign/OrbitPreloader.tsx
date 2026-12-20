"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const PRELOADER_IMAGES = [
  { src: "/orbit/orbit-03-ai.jpg", alt: "Chrome & glass orbital AI sculpture" },
  { src: "/orbit/orbit-02-mobile.jpg", alt: "Modern mobile product interface" },
  { src: "/orbit/orbit-07-creative.jpg", alt: "Editorial commercial campaign still life" },
  { src: "/orbit/orbit-04-marketing.jpg", alt: "AI analytics glass prism visual" },
];

export default function OrbitPreloader({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [returning, setReturning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const alreadyVisited =
      typeof window !== "undefined" && sessionStorage.getItem("orbiverse_orbit_loaded") === "1";

    if (prefersReduced) {
      sessionStorage.setItem("orbiverse_orbit_loaded", "1");
      setVisible(false);
      onComplete?.();
      return;
    }

    if (alreadyVisited) {
      setReturning(true);
      setProgress(100);
      const tFade = setTimeout(() => setFading(true), 420);
      const tDone = setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 860);
      return () => {
        clearTimeout(tFade);
        clearTimeout(tDone);
      };
    }

    // First-visit stepped loading sequence (0 -> 100%, switching 4 images every 0.5s)
    const steps = [14, 31, 48, 66, 84, 96, 100];
    let stepIdx = 0;
    const progressTimer = setInterval(() => {
      if (stepIdx < steps.length) {
        setProgress(steps[stepIdx]);
        stepIdx += 1;
      } else {
        clearInterval(progressTimer);
      }
    }, 280);

    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % PRELOADER_IMAGES.length);
    }, 500);

    // Finish smoothly + failsafe cap at 2.6s
    const tFade = setTimeout(() => {
      setProgress(100);
      setFading(true);
      sessionStorage.setItem("orbiverse_orbit_loaded", "1");
    }, 2100);

    const tDone = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 2600);

    return () => {
      clearInterval(progressTimer);
      clearInterval(frameTimer);
      clearTimeout(tFade);
      clearTimeout(tDone);
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      aria-label="Loading Orbiverse"
      role="status"
      className={`fixed inset-0 z-[120] flex flex-col justify-between p-6 sm:p-10 bg-[#F7F7F3] text-[#101014] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Top Row: Percentage Counter */}
      <div className="flex items-start justify-between">
        <div className="font-mono-tech text-sm sm:text-base tracking-tight tabular-nums text-[#101014]">
          {returning ? (
            <span className="inline-flex items-center gap-2 text-[#6845FF]">
              <span className="w-2 h-2 rounded-full bg-[#6845FF]" />
              Synced
            </span>
          ) : (
            <span>{String(progress).padStart(2, "0")}%</span>
          )}
        </div>
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#64646F]">
          Everything in Orbit
        </div>
      </div>

      {/* Center: 4 portrait visuals switching every 0.5s */}
      {!returning && (
        <div className="relative flex-1 flex items-center justify-center my-6">
          <div className="relative w-[220px] sm:w-[270px] md:w-[300px] aspect-[4/5] rounded-[28px] overflow-hidden bg-[#EFEEF8] border border-black/5 shadow-[0_24px_60px_rgba(16,16,20,0.08)]">
            {PRELOADER_IMAGES.map((img, i) => (
              <div
                key={img.src}
                className={`absolute inset-0 transition-opacity duration-150 ${
                  i === frameIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="300px"
                  className="object-cover"
                  priority
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {returning && (
        <div className="flex-1 flex items-center justify-center">
          <span className="font-editorial text-5xl sm:text-7xl text-[#101014] tracking-tight">
            Synced.
          </span>
        </div>
      )}

      {/* Bottom Row: Brand Wordmark + Custom Orbital Spinner */}
      <div className="flex items-end justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <Image src="/0rbb.png" alt="Orbiverse" width={32} height={32} className="object-contain" />
          </div>
          <span className="font-studio font-medium text-lg tracking-tight text-[#101014]">
            Orbiverse
          </span>
        </div>

        <svg
          className="w-9 h-9 text-[#6845FF] animate-spin"
          style={{ animationDuration: "2.4s" }}
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="18" cy="18" r="14" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="6"
            transform="rotate(-32 18 18)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="29" cy="11" r="2.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
