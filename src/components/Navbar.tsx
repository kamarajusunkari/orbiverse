"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown, ArrowRight } from "lucide-react";
import { openCtaModal } from "@/components/CtaModal";

const SERVICE_MENU_GROUPS = [
  {
    heading: "Growth & Marketing",
    items: [
      { name: "Performance Marketing & Ads", href: "/services/performance-marketing" },
      { name: "Conversion Optimization (CRO)", href: "/services/conversion-rate-optimization" },
      { name: "Technical SEO & Authority", href: "/services/seo" },
      { name: "Brand Positioning & Creative", href: "/services/branding-creative" },
      { name: "Autonomous AI & CRM", href: "/services/ai-automation-crm" },
    ],
  },
  {
    heading: "Engineering & Design",
    items: [
      { name: "Full-Stack Web & Next.js", href: "/services/web-development" },
      { name: "UI/UX Product Design", href: "/services/ui-ux-design" },
      { name: "AEO & GEO – AI Search", href: "/services/aeo-geo" },
      { name: "E-Commerce Storefronts", href: "/services/ecommerce-development" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [introReady, setIntroReady] = useState(false);
  const [logoSettled, setLogoSettled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Enforce light theme
    document.documentElement.classList.remove("dark");
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("orbiverse-theme", "light");

    const onIntroReady = () => setIntroReady(true);
    const onLogoSettled = () => setLogoSettled(true);

    if (pathname !== "/") {
      setIntroReady(true);
      setLogoSettled(true);
    }

    window.addEventListener("orbiverse:intro-ready", onIntroReady);
    window.addEventListener("orbiverse:logo-settled", onLogoSettled);

    const fallback = setTimeout(() => {
      setIntroReady(true);
      setLogoSettled(true);
    }, 3800);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("orbiverse:intro-ready", onIntroReady);
      window.removeEventListener("orbiverse:logo-settled", onLogoSettled);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(fallback);
    };
  }, []);

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Our Work", href: "/#case-studies" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Process", href: "/#process" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        !introReady ? "opacity-0" : "opacity-100"
      } pt-3 sm:pt-4 md:pt-5 pb-2 px-3 sm:px-6`}
    >
      <div
        className={`max-w-[1400px] mx-auto pointer-events-auto rounded-2xl sm:rounded-full px-4 sm:px-6 py-1.5 sm:py-2 relative flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? "bg-white/85 backdrop-blur-2xl border border-slate-200/90 shadow-[0_12px_32px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.8)]"
            : "bg-white/70 backdrop-blur-xl border border-slate-200/60 shadow-xs"
        }`}
      >
        {/* ================= LEFT: LOGO ================= */}
        <div className="flex items-center z-10">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group">
            <div
              id="header-logo-dock"
              className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-[64px] md:h-[64px] flex-shrink-0 transition-opacity duration-200 group-hover:scale-105 ${
                !logoSettled ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image
                src="/0rbb.png"
                alt="Orbiverse Logo"
                width={64}
                height={64}
                className="w-full h-full object-contain filter brightness-105 drop-shadow-sm"
                priority
              />
            </div>
            <span className="font-heading font-black text-xl sm:text-2xl md:text-[28px] tracking-tight text-slate-950 transition-colors">
              Orbiverse
            </span>
          </Link>
        </div>

        {/* ================= MIDDLE: DESKTOP MENU ================= */}
        <nav
          className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto"
          aria-label="Main Navigation"
        >
          <div
            ref={dropdownRef}
            className={`relative flex items-center rounded-full px-1.5 py-1 transition-all duration-300 ${
              isScrolled
                ? "border-0 bg-transparent"
                : "border border-slate-200/70 bg-slate-50/70 backdrop-blur-md shadow-2xs"
            }`}
          >
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <div className="flex items-center">
                    <Link
                      href={link.href}
                      onClick={() => setIsServicesOpen(false)}
                      className="inline-flex items-center gap-1 px-3 xl:px-3.5 py-1.5 text-[14.5px] xl:text-[15.5px] font-semibold tracking-tight rounded-full transition-all duration-200 text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 cursor-pointer whitespace-nowrap"
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isServicesOpen ? "rotate-180 text-[#101063]" : ""
                        }`}
                      />
                    </Link>
                  </div>

                  {/* Desktop Services Mega-Dropdown */}
                  {isServicesOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[560px] z-50">
                      <div className="rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_24px_60px_rgba(15,23,42,0.14)] p-5">
                        <div className="grid grid-cols-2 gap-5">
                          {SERVICE_MENU_GROUPS.map((group) => (
                            <div key={group.heading}>
                              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#101063] px-2.5 mb-2">
                                {group.heading}
                              </span>
                              <div className="flex flex-col gap-0.5">
                                {group.items.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className="px-2.5 py-2 rounded-xl text-[13px] font-semibold text-slate-700 hover:text-[#101063] hover:bg-blue-50/70 transition-colors flex items-center justify-between group/item"
                                  >
                                    <span>{item.name}</span>
                                    <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#101063]" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between px-2">
                          <Link
                            href="/services"
                            onClick={() => setIsServicesOpen(false)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101063] hover:underline"
                          >
                            <span>View All Services Directory</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>

                          <Link
                            href="/drift-audit"
                            onClick={() => setIsServicesOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
                          >
                            <span>Free Drift Audit</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="px-3 xl:px-3.5 py-1.5 text-[14.5px] xl:text-[15.5px] font-semibold tracking-tight rounded-full transition-all duration-200 text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 cursor-pointer whitespace-nowrap"
                >
                  {link.name}
                </Link>
              )
            )}
          </div>
        </nav>

        {/* ================= RIGHT: CTA BUTTON & MOBILE TOGGLE ================= */}
        <div className="flex items-center gap-2.5 sm:gap-3 z-10">
          <button
            type="button"
            onClick={() => openCtaModal("Navbar")}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 xl:px-5 py-2 rounded-full text-[13.5px] xl:text-[14.5px] font-semibold transition-all hover:scale-[1.02] cursor-pointer shadow-2xs border border-slate-300 bg-white hover:bg-[#101063] text-slate-900 hover:text-white whitespace-nowrap"
          >
            <span>Free Drift Audit</span>
            <ArrowUpRight className="w-4 h-4 opacity-80" />
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-full transition-all border border-slate-200 bg-white/80 text-slate-900 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DROPDOWN ================= */}
      {isMenuOpen && (
        <div className="max-w-[1400px] mx-auto pointer-events-auto mt-2 rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-2xl px-4 sm:px-5 pt-3 pb-5 flex flex-col gap-1.5 shadow-xl max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.name} className="flex flex-col">
                <div className="flex items-center justify-between rounded-xl hover:bg-slate-50 transition-colors">
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-grow text-base font-semibold py-2.5 px-4 text-slate-800 hover:text-[#101063]"
                  >
                    {link.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    aria-label="Expand services list"
                    aria-expanded={isMobileServicesOpen}
                    className="p-2.5 mr-1 rounded-lg text-slate-500 hover:text-[#101063] hover:bg-slate-100 cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isMobileServicesOpen ? "rotate-180 text-[#101063]" : ""
                      }`}
                    />
                  </button>
                </div>

                {isMobileServicesOpen && (
                  <div className="mx-3 mt-1 mb-2 pl-3 border-l-2 border-blue-100 flex flex-col gap-2">
                    {SERVICE_MENU_GROUPS.map((group) => (
                      <div key={group.heading} className="pt-1">
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#101063] px-2 mb-1">
                          {group.heading}
                        </span>
                        <div className="flex flex-col gap-0.5">
                          {group.items.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => {
                                setIsMenuOpen(false);
                                setIsMobileServicesOpen(false);
                              }}
                              className="text-sm font-medium py-1.5 px-2 rounded-lg text-slate-600 hover:text-[#101063] hover:bg-blue-50/60 transition-colors"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Link
                      href="/services"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMobileServicesOpen(false);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101063] py-1.5 px-2"
                    >
                      <span>All Services Directory</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-semibold py-2.5 px-4 rounded-xl text-slate-800 hover:text-[#101063] hover:bg-slate-50 transition-colors"
              >
                {link.name}
              </Link>
            )
          )}

          <div className="pt-2 mt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                openCtaModal("MobileNav");
              }}
              className="w-full text-center py-3 rounded-full text-sm font-bold bg-[#101063] text-white flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              <span>Free Drift Audit</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
