"use client";

import React from "react";

interface ClientLogo {
  id: string;
  src: string;
  alt: string;
  darkPill?: boolean;
  extraFilter?: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "aura-pathways",
    src: "/clients/aura-pathways.webp",
    alt: "Aura Pathways Overseas Educations",
  },
  {
    id: "cornerstone",
    src: "/clients/cornerstone.png",
    alt: "a Cornerstone Constructions & Solutions",
    extraFilter: "brightness-75 contrast-125",
  },
  {
    id: "cattorini",
    src: "/clients/cattorini.webp",
    alt: "Cattorini Made in Italy",
  },
  {
    id: "consciento",
    src: "/clients/consciento.png",
    alt: "Consciento Organizational Psychology & Analytics",
  },
  {
    id: "ayuronix",
    src: "/clients/client-brand.avif",
    alt: "Ayuronix",
    extraFilter: "brightness-90 contrast-125",
  },
  {
    id: "nebras",
    src: "/clients/client-logo-02.avif",
    alt: "Nebras",
  },
  {
    id: "forestique",
    src: "/clients/forestique.avif",
    alt: "Forestique Skincare",
  },
  {
    id: "anthlete",
    src: "/clients/client-dark.avif",
    alt: "Anthlete Nutritions",
    darkPill: true,
  },
];

export default function ClientsSection() {
  const marqueeItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      className="py-10 sm:py-14 bg-white relative overflow-hidden"
    >
      {/* Infinite Monochrome Client Logo Marquee */}
      <div className="w-full overflow-hidden relative flex items-center">
        {/* Left Edge Fade */}
        <div className="absolute top-0 bottom-0 left-0 w-14 sm:w-28 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

        {/* Right Edge Fade */}
        <div className="absolute top-0 bottom-0 right-0 w-14 sm:w-28 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex items-center gap-8 sm:gap-12 w-max animate-clients-marquee py-3 hover:[animation-play-state:paused]">
          {marqueeItems.map((logo, idx) => {
            const isDuplicate = idx >= CLIENT_LOGOS.length;
            return (
              <div
                key={`${logo.id}-${idx}`}
                aria-hidden={isDuplicate ? true : undefined}
                className={`group h-16 sm:h-20 w-40 sm:w-48 px-4 py-2.5 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${logo.darkPill
                    ? "bg-slate-950 border border-slate-800 shadow-xs"
                    : "bg-white border border-slate-100"
                  }`}
              >
                <img
                  src={logo.src}
                  alt={isDuplicate ? "" : logo.alt}
                  loading="lazy"
                  className={`max-h-11 sm:max-h-12 w-auto max-w-full object-contain transition-all duration-300 grayscale opacity-85 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 ${logo.extraFilter ?? "contrast-125"
                    }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes clientsMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-clients-marquee {
          animation: clientsMarquee 28s linear infinite;
        }
      `}</style>
    </section>
  );
}
