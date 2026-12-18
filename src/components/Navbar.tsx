"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Code2,
  Cpu,
  Layout,
  Menu,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import { openCtaModal } from "@/components/CtaModal";

const SERVICE_MENU_GROUPS = [
  {
    heading: "Growth & Performance",
    items: [
      {
        name: "Performance Marketing & Ads",
        desc: "Meta, Google, YouTube & LinkedIn",
        href: "/services/performance-marketing",
        Icon: TrendingUp,
      },
      {
        name: "Conversion Optimization (CRO)",
        desc: "Landing pages, funnels & A/B tests",
        href: "/services/conversion-rate-optimization",
        Icon: Target,
      },
      {
        name: "Technical SEO & Authority",
        desc: "Rankings, Core Web Vitals & links",
        href: "/services/seo",
        Icon: Search,
      },
      {
        name: "Brand Positioning & Creative",
        desc: "Identity, hooks & ad creative",
        href: "/services/branding-creative",
        Icon: Sparkles,
      },
      {
        name: "Autonomous AI & CRM",
        desc: "AI bots, WhatsApp & HubSpot sync",
        href: "/services/ai-automation-crm",
        Icon: Bot,
      },
    ],
  },
  {
    heading: "Engineering & AI Search",
    items: [
      {
        name: "Full-Stack Web & Next.js",
        desc: "Sub-second React & WordPress apps",
        href: "/services/web-development",
        Icon: Code2,
      },
      {
        name: "UI/UX Product Design",
        desc: "Figma systems & user flows",
        href: "/services/ui-ux-design",
        Icon: Layout,
      },
      {
        name: "AEO & GEO – AI Search",
        desc: "ChatGPT, Perplexity & AI Overviews",
        href: "/services/aeo-geo",
        Icon: Cpu,
      },
      {
        name: "E-Commerce Storefronts",
        desc: "Shopify, WooCommerce & D2C",
        href: "/services/ecommerce-development",
        Icon: ShoppingBag,
      },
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
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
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
    }, 2000);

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
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [pathname]);

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 140);
  };

  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Process", href: "/#process" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/services") return pathname?.startsWith("/services");
    if (href.startsWith("/#")) return false;
    return pathname === href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 w-full pointer-events-none transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        !introReady ? "opacity-0" : "opacity-100"
      } pt-3 sm:pt-4 pb-2 px-3 sm:px-6`}
    >
      <div
        className={`max-w-[1400px] mx-auto pointer-events-auto rounded-2xl sm:rounded-full px-4 sm:px-6 py-2 relative flex items-center justify-between gap-4 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-2xl border border-slate-200/80 shadow-[0_14px_40px_rgba(16,16,99,0.10),inset_0_1px_0_rgba(255,255,255,0.9)]"
            : "bg-white/65 backdrop-blur-2xl border border-white/70 shadow-[0_8px_32px_rgba(16,16,99,0.06),inset_0_1px_0_rgba(255,255,255,0.85)]"
        }`}
      >
        {/* ================= LEFT: LOGO ================= */}
        <div className="flex items-center flex-shrink-0 z-10">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div
              id="header-logo-dock"
              className={`relative w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 flex-shrink-0 transition-opacity duration-200 group-hover:scale-105 ${
                !logoSettled ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image
                src="/0rbb.png"
                alt="Orbiverse Logo"
                width={56}
                height={56}
                className="w-full h-full object-contain filter brightness-105 drop-shadow-sm"
                priority
              />
            </div>
            <span className="font-heading font-black text-xl sm:text-2xl tracking-tight text-black transition-colors">
              Orbiverse
            </span>
          </Link>
        </div>

        {/* ================= MIDDLE: DESKTOP MENU (NO INNER GLASS PILL) ================= */}
        <nav
          ref={dropdownRef}
          className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 z-20"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
              >
                <Link
                  href={link.href}
                  onClick={() => setIsServicesOpen(false)}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 text-[14.5px] xl:text-[15px] font-semibold tracking-tight rounded-full transition-all duration-200 whitespace-nowrap ${
                    isLinkActive(link.href) || isServicesOpen
                      ? "bg-[#B0E0E6]/40 text-[#101063]"
                      : "text-slate-700 hover:text-[#101063] hover:bg-slate-100/70"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180 text-[#101063]" : ""
                    }`}
                  />
                </Link>

                {/* Desktop Services Mega-Dropdown */}
                {isServicesOpen && (
                  <div
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[660px] z-50"
                  >
                    <div className="rounded-3xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_30px_70px_rgba(16,16,99,0.16)] overflow-hidden">
                      <div className="p-6 grid grid-cols-2 gap-6">
                        {SERVICE_MENU_GROUPS.map((group) => (
                          <div key={group.heading}>
                            <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#101063] px-3 py-1 rounded-full bg-[#B0E0E6]/40 mb-3">
                              {group.heading}
                            </span>
                            <div className="flex flex-col gap-1">
                              {group.items.map((item) => {
                                const Icon = item.Icon;
                                const isCurrent = pathname === item.href;
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className={`p-2.5 rounded-2xl transition-all flex items-center gap-3 group/item ${
                                      isCurrent
                                        ? "bg-[#B0E0E6]/35"
                                        : "hover:bg-[#f8fafd]"
                                    }`}
                                  >
                                    <div
                                      className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                        isCurrent
                                          ? "bg-[#101063] text-white"
                                          : "bg-slate-100 text-[#101063] group-hover/item:bg-[#101063] group-hover/item:text-white"
                                      }`}
                                    >
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <div className="text-[13px] font-bold text-slate-900 group-hover/item:text-[#101063] truncate transition-colors">
                                        {item.name}
                                      </div>
                                      <div className="text-[11px] text-slate-500 truncate">
                                        {item.desc}
                                      </div>
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#101063] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all flex-shrink-0" />
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Dropdown Footer Strip */}
                      <div className="px-6 py-3.5 bg-[#f8fafd] border-t border-slate-200/80 flex items-center justify-between">
                        <Link
                          href="/services"
                          onClick={() => setIsServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101063] hover:underline"
                        >
                          <span>Explore All 9 Capabilities</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <Link
                          href="/drift-audit"
                          onClick={() => setIsServicesOpen(false)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#101063] hover:bg-[#0b0b47] text-white text-xs font-bold transition-colors"
                        >
                          <span>Get your growth plan</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#B0E0E6]" />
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
                className={`px-3.5 py-2 text-[14.5px] xl:text-[15px] font-semibold tracking-tight rounded-full transition-all duration-200 whitespace-nowrap ${
                  isLinkActive(link.href)
                    ? "bg-[#B0E0E6]/40 text-[#101063]"
                    : "text-slate-700 hover:text-[#101063] hover:bg-slate-100/70"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </nav>

        {/* ================= RIGHT: CTA BUTTON & MOBILE TOGGLE ================= */}
        <div className="flex items-center gap-2.5 flex-shrink-0 z-10">
          <button
            type="button"
            onClick={() => openCtaModal("Navbar")}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 xl:px-5 py-2.5 rounded-full text-[13.5px] xl:text-[14px] font-bold transition-all hover:scale-[1.02] active:scale-95 cursor-pointer bg-[#101063] hover:bg-[#0b0b47] text-white shadow-sm whitespace-nowrap"
          >
            <span>Get your growth plan</span>
            <ArrowUpRight className="w-4 h-4 text-[#B0E0E6]" />
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2.5 rounded-full transition-all border border-slate-200/90 bg-white/80 text-slate-900 hover:border-[#101063] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU DROPDOWN ================= */}
      {isMenuOpen && (
        <div className="max-w-[1400px] mx-auto pointer-events-auto mt-2.5 rounded-3xl border border-slate-200/90 bg-white/95 backdrop-blur-2xl p-4 sm:p-5 flex flex-col gap-1.5 shadow-[0_24px_60px_rgba(16,16,99,0.16)] max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) =>
            link.hasDropdown ? (
              <div key={link.name} className="flex flex-col">
                <div
                  className={`flex items-center justify-between rounded-2xl transition-colors ${
                    isLinkActive(link.href)
                      ? "bg-[#B0E0E6]/35"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex-grow text-base font-bold py-3 px-4 text-slate-900 hover:text-[#101063]"
                  >
                    {link.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    aria-label="Expand services list"
                    aria-expanded={isMobileServicesOpen}
                    className="p-2.5 mr-1.5 rounded-xl text-slate-600 hover:text-[#101063] hover:bg-white cursor-pointer"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isMobileServicesOpen ? "rotate-180 text-[#101063]" : ""
                      }`}
                    />
                  </button>
                </div>

                {isMobileServicesOpen && (
                  <div className="mt-2 mb-2 px-2 flex flex-col gap-3">
                    {SERVICE_MENU_GROUPS.map((group) => (
                      <div key={group.heading} className="space-y-1">
                        <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#101063] px-2.5 py-0.5 rounded-full bg-[#B0E0E6]/40">
                          {group.heading}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          {group.items.map((item) => {
                            const Icon = item.Icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => {
                                  setIsMenuOpen(false);
                                  setIsMobileServicesOpen(false);
                                }}
                                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#f8fafd] border border-slate-100 hover:border-[#B0E0E6] text-slate-800 hover:text-[#101063] transition-colors"
                              >
                                <div className="w-7 h-7 rounded-lg bg-white border border-slate-200/80 text-[#101063] flex items-center justify-center flex-shrink-0">
                                  <Icon className="w-3.5 h-3.5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold truncate">
                                    {item.name}
                                  </div>
                                  <div className="text-[10px] text-slate-500 truncate">
                                    {item.desc}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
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
                      <span>View All Services Directory</span>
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
                className={`text-base font-bold py-3 px-4 rounded-2xl transition-colors ${
                  isLinkActive(link.href)
                    ? "bg-[#B0E0E6]/35 text-[#101063]"
                    : "text-slate-900 hover:text-[#101063] hover:bg-slate-50"
                }`}
              >
                {link.name}
              </Link>
            )
          )}

          <div className="pt-3 mt-1 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                openCtaModal("MobileNav");
              }}
              className="w-full text-center py-3.5 rounded-full text-sm font-bold bg-[#101063] hover:bg-[#0b0b47] text-white flex items-center justify-center gap-1.5 shadow-md cursor-pointer"
            >
              <span>Get your growth plan</span>
              <ArrowUpRight className="w-4 h-4 text-[#B0E0E6]" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
