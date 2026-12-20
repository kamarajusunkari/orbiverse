"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Moon, Sun } from "lucide-react";
import { openCtaModal } from "@/components/CtaModal";

const MENU_GROUPS = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "#hero" },
      { label: "About", href: "#about" },
      { label: "Work", href: "/case-studies" },
      { label: "Process", href: "#process" },
    ],
  },
  {
    title: "Expertise",
    links: [
      { label: "Technology", href: "/services/web-development" },
      { label: "Marketing", href: "/services/performance-marketing" },
      { label: "Design", href: "/services/ui-ux-design" },
      { label: "AI & Automation", href: "/services/ai-automation-crm" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Drift Audit", href: "/drift-audit" },
      { label: "LinkedIn", href: "https://linkedin.com/company/orbiverse-co", external: true },
      { label: "Instagram", href: "https://instagram.com/orbiverse.co", external: true },
    ],
  },
];

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function OrbitNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrollPct, setScrollPct] = useState(0);
  const labelTimer = React.useRef<number | undefined>(undefined);
  const [labelText, setLabelText] = useState("Menu");

  useEffect(() => {
    const saved = localStorage.getItem("orbiverse-studio-theme");
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenuOpen(false); scrambleTo("Menu"); }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(labelTimer.current);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const scrambleTo = (target: string) => {
    let iteration = 0;
    window.clearInterval(labelTimer.current);
    const id = window.setInterval(() => {
      setLabelText(
        target
          .split("")
          .map((ch, idx) => {
            if (idx < iteration) return ch;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join("")
      );
      iteration += 0.5;
      if (iteration >= target.length) {
        setLabelText(target);
        clearInterval(id);
      }
    }, 28);
    labelTimer.current = id;
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    scrambleTo(next ? "Close" : "Menu");
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("orbiverse-studio-theme", next);
  };

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    scrambleTo("Menu");
    if (href.startsWith("#")) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* Backdrop when menu expands */}
      <div
        aria-hidden="true"
        onClick={() => {
          setMenuOpen(false);
          scrambleTo("Menu");
        }}
        className={`fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 sm:pt-5 pointer-events-none">
        <div className="max-w-[1680px] mx-auto flex items-center justify-between gap-3">
          {/* LEFT: Orbiverse Symbol & Wordmark */}
          <Link
            href="/"
            className="pointer-events-auto inline-flex items-center gap-2.5 px-2 py-1.5 rounded-full bg-[var(--bg-color)]/75 backdrop-blur-md border border-[var(--border-color)] hover:opacity-80 transition-opacity min-h-[44px]"
          >
            <Image
              src="/0rbb.png"
              alt="Orbiverse logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
              priority
            />
            <span className="font-studio font-medium text-[15px] sm:text-base tracking-tight text-[var(--text-main)] pr-1.5">
              Orbiverse
            </span>
          </Link>

          {/* CENTER: Floating Lavender Control Pill */}
          <div className="pointer-events-auto sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex flex-col items-center">
            <div className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-2.5 h-[44px] sm:h-[48px] rounded-full bg-[#DCD5FF] dark:bg-[#1E1E29] text-[#101014] dark:text-[#F7F7FA] border border-[#101014]/10 dark:border-white/10 shadow-[0_12px_32px_rgba(16,16,20,0.08)]">
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex items-center gap-2 pl-2.5 pr-3 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer min-w-[44px]"
              >
                <span className="relative w-4 h-3 flex flex-col justify-between">
                  <span
                    className={`block w-full h-[1.5px] bg-current transition-transform duration-300 ${
                      menuOpen ? "translate-y-[5px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block w-full h-[1.5px] bg-current transition-transform duration-300 ${
                      menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                    }`}
                  />
                </span>
                <span className="font-studio font-medium text-sm tracking-tight w-[42px] text-left">
                  {labelText}
                </span>
              </button>

              <span className="hidden sm:block w-px h-4 bg-current/15" aria-hidden="true" />

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
                className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>

              <span
                aria-label="Scroll progress"
                className="hidden sm:inline-flex font-mono-tech text-[11px] font-medium tabular-nums px-2.5 py-1 rounded-full bg-white/70 dark:bg-black/30 text-[#101014] dark:text-[#F7F7FA]"
              >
                {String(scrollPct).padStart(2, "0")}%
              </span>
            </div>
          </div>

          {/* RIGHT: Circular Contact Icon + Start a project CTA */}
          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href="/contact"
              aria-label="Contact Orbiverse"
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-[var(--bg-color)]/80 backdrop-blur-md border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[#DCD5FF] hover:text-[#101014] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => openCtaModal("Navbar")}
              className="hidden sm:inline-flex items-center gap-1.5 h-[44px] px-5 rounded-full bg-[#101014] dark:bg-[#F7F7FA] text-[#F7F7FA] dark:text-[#101014] text-sm font-medium tracking-tight hover:bg-[#6845FF] dark:hover:bg-[#947AFF] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start a project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide-In Floating Menu Panel */}
      <aside
        aria-label="Navigation drawer"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed top-20 sm:top-24 right-4 sm:right-6 lg:right-10 bottom-4 sm:bottom-6 z-50 w-[min(90vw,420px)] rounded-[28px] bg-[#F7F7F3] dark:bg-[#16161E] border border-[var(--border-color)] shadow-[0_30px_80px_rgba(16,16,20,0.18)] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto origin-right transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-[110%] pointer-events-none"
        }`}
      >
        <div className="space-y-7">
          {MENU_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
                {group.title}
              </p>
              <ul className="space-y-1.5">
                {group.links.map((item) => (
                  <li key={item.label}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setMenuOpen(false);
                          scrambleTo("Menu");
                        }}
                        className="group inline-flex items-center gap-1.5 text-[22px] sm:text-[24px] font-medium tracking-tight text-[var(--text-main)] hover:text-[#6845FF] transition-colors py-0.5"
                      >
                        <span className="roll-link">
                          <span>{item.label}</span>
                          <span aria-hidden="true">{item.label}</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-60" />
                      </a>
                    ) : item.href.startsWith("#") ? (
                      <button
                        type="button"
                        onClick={() => handleAnchorClick(item.href)}
                        className="group inline-flex items-center text-[22px] sm:text-[24px] font-medium tracking-tight text-[var(--text-main)] hover:text-[#6845FF] transition-colors py-0.5 cursor-pointer"
                      >
                        <span className="roll-link">
                          <span>{item.label}</span>
                          <span aria-hidden="true">{item.label}</span>
                        </span>
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => {
                          setMenuOpen(false);
                          scrambleTo("Menu");
                        }}
                        className="group inline-flex items-center text-[22px] sm:text-[24px] font-medium tracking-tight text-[var(--text-main)] hover:text-[#6845FF] transition-colors py-0.5"
                      >
                        <span className="roll-link">
                          <span>{item.label}</span>
                          <span aria-hidden="true">{item.label}</span>
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-5 border-t border-[var(--border-color)] flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="sm:hidden inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider px-3.5 py-2 rounded-full border border-[var(--border-color)]"
            >
              {theme === "light" ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              hello@orbiverse.co · Hyderabad, India
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              scrambleTo("Menu");
              openCtaModal("MobileDrawer");
            }}
            className="sm:hidden w-full inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#101014] dark:bg-[#F7F7FA] text-[#F7F7FA] dark:text-[#101014] text-sm font-medium cursor-pointer"
          >
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </>
  );
}
