"use client";

import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ProcessSection from "@/components/ProcessSection";
import ToolsUsedSection from "@/components/ToolsUsedSection";
import ServicesStackSection from "@/components/ServicesStackSection";
import FAQAccordion from "@/components/FAQAccordion";
import CtaSection from "@/components/CtaSection";
import WorkWithUsToggleSection from "@/components/WorkWithUsToggleSection";
import { ArrowRight } from "lucide-react";
import { openCtaModal } from "@/components/CtaModal";

const HOMEPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.orbiverse.co/#organization",
      name: "Orbiverse Media & Strategy LLP",
      alternateName: "Orbiverse",
      url: "https://www.orbiverse.co",
      logo: "https://www.orbiverse.co/0rbb.png",
      email: "hello@orbiverse.co",
      sameAs: [
        "https://instagram.com/orbiverse.co",
        "https://linkedin.com/company/orbiverse-co",
        "https://youtube.com/@orbiverse-co",
        "https://facebook.com/orbiverse.co",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.orbiverse.co/#service",
      name: "Orbiverse Media & Strategy LLP",
      url: "https://www.orbiverse.co",
      image: "https://www.orbiverse.co/0rbb.png",
      email: "hello@orbiverse.co",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      areaServed: ["India", "Worldwide"],
      parentOrganization: {
        "@id": "https://www.orbiverse.co/#organization",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOMEPAGE_JSON_LD) }}
      />
      <Navbar />

      <main className="flex-1 relative overflow-x-clip w-full">
        {/* IMMERSIVE HERO SECTION WITH PRELOADER (STICKY) */}
        <HeroSection />

        {/* CONTENT CURTAIN: SLIDES UP OVER STICKY HERO (PURE LIGHT THEME) */}
        <div className="relative z-10 bg-white">
          {/* ABOUT US SECTION (SECTION 2 - MATCHING REFERENCE IMAGE) */}
          <AboutSection />

          {/* SERVICES STACKING CARDS SECTION (MATCHING REFERENCE DESIGN & STACK ANIMATION) */}
          <ServicesStackSection />

          {/* PROVEN IMPACT & CASE STUDIES MARQUEE CAROUSEL */}
          <CaseStudiesSection />

          {/* TOOLS WE USE / INTEGRATIONS CATALOG (CLAY GLASSMORPHISM STYLE) */}
          <ToolsUsedSection />

          {/* AGILE 5-PHASE EXECUTION METHODOLOGY */}
          <ProcessSection />

          {/* BOLD AGENCY BANNER */}
          <section className="py-16 bg-[#0b0826] text-white border-y border-[#261f5c] relative overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-screen">
              <Image
                src="/2d9b0edc-3651-4bae-b2e7-1d024722e466.webp"
                alt=""
                fill
                className="object-cover object-center"
              />
            </div>
            <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-[#5b3bd1]/20 blur-3xl pointer-events-none" />
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
              <div className="reveal-fade-right">
                <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
                  Most agencies report what they did.<br />
                  <span className="text-[#a892ff]">We report what it brought back.</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => openCtaModal("AgencyBanner")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-white text-[#0b0826] hover:bg-neutral-100 transition-colors flex-shrink-0 reveal-fade-left delay-100 cursor-pointer shadow-md"
              >
                <span>See our reporting framework</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* WHEN PEOPLE DO / DON'T WORK WITH US (INTERACTIVE TOGGLE SECTION) */}
          <WorkWithUsToggleSection />

          {/* FAQ ACCORDION */}
          <FAQAccordion />

          {/* CTA BANNER (ABOVE FOOTER) */}
          <CtaSection />
        </div>
      </main>

      <Footer />
    </>
  );
}
