"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const CYCLING_PHRASES = ["We design.", "We develop.", "We scale."];

const CLIENT_LOGOS = [
  { name: "Cattorini", src: "/clients/cattorini.webp" },
  { name: "Anthlete Nutrition", src: "/clients/anthlete.png" },
  { name: "Consciento", src: "/clients/consciento.png" },
  { name: "Forestique", src: "/clients/forestique.avif" },
  { name: "Aura Pathways", src: "/clients/aura-pathways.webp" },
  { name: "Cornerstone", src: "/clients/cornerstone.png" },
];

export default function IntroOrbitSection() {
  const [activePhrase, setActivePhrase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActivePhrase((prev) => (prev + 1) % CYCLING_PHRASES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="about"
      className="relative w-full py-24 sm:py-32 lg:py-40 bg-[var(--bg-color)] text-[var(--text-main)] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6845FF] dark:text-[#C8BBFF]">
              One Connected Team
            </span>
            <h2 className="font-studio font-normal text-[38px] sm:text-[52px] lg:text-[62px] leading-[1.02] tracking-[-0.035em] text-[var(--text-main)]">
              From your <em className="font-editorial text-[1.08em]">idea</em>
              <br />
              to real business growth.
            </h2>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[var(--text-muted)] max-w-[490px]">
              We bring engineers, designers and marketers together to build digital products,
              attract the right customers and turn attention into revenue.
            </p>
          </div>

          {/* Right Masked Vertical Cycling Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:items-end select-none">
            <div className="flex flex-col gap-1 sm:gap-2 lg:text-right">
              {CYCLING_PHRASES.map((phrase, idx) => {
                const isActive = idx === activePhrase;
                return (
                  <button
                    key={phrase}
                    type="button"
                    onClick={() => setActivePhrase(idx)}
                    className={`font-studio font-normal text-[44px] sm:text-[64px] lg:text-[82px] leading-[0.98] tracking-[-0.04em] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] text-left lg:text-right cursor-pointer ${
                      isActive
                        ? "opacity-100 text-[var(--text-main)] translate-x-0"
                        : "opacity-20 text-[var(--text-muted)] hover:opacity-45"
                    }`}
                  >
                    {phrase}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Horizontal Verified Client Logo Marquee */}
      <div className="mt-20 sm:mt-28 pt-10 border-t border-[var(--border-color)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-6 flex items-center justify-between">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Selected client partnerships
          </span>
          <span className="font-mono-tech text-[11px] text-[var(--text-muted)] hidden sm:inline">
            D2C · Wellness · B2B · Real Estate · Education
          </span>
        </div>

        <div
          className="w-full overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="animate-logo-marquee-x flex items-center gap-12 sm:gap-20 w-max py-4 px-6">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="relative h-10 sm:h-12 w-32 sm:w-40 flex items-center justify-center opacity-75 hover:opacity-100 transition-opacity grayscale dark:invert dark:opacity-80"
                title={logo.name}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={160}
                  height={48}
                  className="max-h-10 sm:max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
