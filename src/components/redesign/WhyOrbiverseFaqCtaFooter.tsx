"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight, CheckCircle2, Minus, Plus } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "Technology and marketing under one roof",
    desc: "No hand-offs between separate web vendors and ad agencies. One team owns the entire growth loop.",
  },
  {
    number: "02",
    title: "Direct access to specialists",
    desc: "Work directly with the engineers, designers, and media buyers building and scaling your business.",
  },
  {
    number: "03",
    title: "Transparent reporting",
    desc: "Clear visibility into ad spend, tracking health, qualified leads, and bottom-line pipeline.",
  },
  {
    number: "04",
    title: "Revenue-focused decision making",
    desc: "Every creative test, landing page edit, and technical sprint maps to measurable commercial impact.",
  },
  {
    number: "05",
    title: "Scalable technology",
    desc: "Fast, accessible web architectures, server-side attribution, and clean CRM automations built to last.",
  },
  {
    number: "06",
    title: "Continuous optimization",
    desc: "Weekly iterations across creative, search visibility, funnels, and lifecycle retention.",
  },
];

const HOME_FAQS = [
  {
    question: "What does Orbiverse do?",
    answer:
      "Orbiverse is a technology and performance marketing studio based in Hyderabad, India, working with businesses worldwide. We design brands, build websites, web apps, and e-commerce platforms, automate CRM/AI workflows, and run measurable Google, Meta, SEO, AEO & GEO growth campaigns.",
  },
  {
    question: "Can you build our website and manage our marketing?",
    answer:
      "Yes — that is our core advantage. Building your product and running your acquisition together removes tracking gaps, speeds up landing page testing, and aligns every rupee of ad spend with revenue.",
  },
  {
    question: "Do you develop custom software and applications?",
    answer:
      "Yes. We build high-speed Next.js websites, custom full-stack web applications, e-commerce storefronts, and mobile-first product experiences integrated with your CRM and payment stack.",
  },
  {
    question: "How does the free Drift Audit work?",
    answer:
      "It is a focused 30-minute diagnostic session. Before the call, we inspect your ad accounts, tracking setup, and conversion funnel. You receive a live Drift Map highlighting where revenue is leaking plus your top three prioritized fixes.",
  },
  {
    question: "Can you integrate with our existing CRM?",
    answer:
      "Yes. We connect web forms, landing pages, WhatsApp/AI chat assistants, and ad platforms directly into HubSpot, Zoho, Pipedrive, or custom APIs so no lead slips through the cracks.",
  },
  {
    question: "How do you measure marketing performance?",
    answer:
      "We establish server-side CAPI, GA4, and conversion attribution before scaling spend — reporting on qualified pipeline, verified ROAS, CAC, and revenue rather than vanity clicks.",
  },
  {
    question: "Do we retain ownership of our website and ad accounts?",
    answer:
      "Yes, 100%. All source code, ad accounts, GTM containers, GA4 properties, and creative assets remain strictly under your company's name with full administrative access.",
  },
  {
    question: "How can we start a project?",
    answer:
      "Submit the project enquiry form below or book a free Drift Audit. We reply quickly with next steps and a clear scope tailored to your growth stage.",
  },
];

const BUDGET_OPTIONS = [
  "₹1L – ₹3L / $1.5k – $4k",
  "₹3L – ₹8L / $4k – $10k",
  "₹8L – ₹20L / $10k – $25k",
  "₹20L+ / $25k+",
];

export default function WhyOrbiverseFaqCtaFooter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Form state wired to existing /api/drift-audit endpoint
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [services, setServices] = useState("Technology & Marketing");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your name and business email.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/drift-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          website: company,
          monthlySpend: budget,
          bottleneck: services,
          notes: details,
          source: "homepage-orbit-cta",
        }),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setCompany("");
      setDetails("");
    } catch {
      setErrorMsg(
        "Could not submit right now. Please email hello@orbiverse.co directly and our team will respond right away."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 13. WHY ORBIVERSE */}
      <section className="relative w-full py-24 sm:py-32 bg-[var(--bg-secondary)] text-[var(--text-main)]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-[820px] mb-14 sm:mb-20">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6845FF] dark:text-[#C8BBFF]">
              Why Orbiverse
            </span>
            <h2 className="font-studio font-normal text-[40px] sm:text-[58px] lg:text-[72px] leading-[1.0] tracking-[-0.04em] mt-3">
              One team.
              <br />
              One strategy.
              <br />
              One <em className="font-editorial text-[1.08em]">orbit.</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)] rounded-[28px] overflow-hidden border border-[var(--border-color)]">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-[var(--bg-color)] p-7 sm:p-9 flex flex-col justify-between gap-6 hover:bg-[var(--surface-alt)] transition-colors"
              >
                <span className="font-mono-tech text-[11px] text-[#6845FF] dark:text-[#C8BBFF]">
                  {pillar.number}
                </span>
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-medium tracking-tight leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[14.5px] sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="relative w-full py-24 sm:py-32 bg-[var(--bg-color)] text-[var(--text-main)]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
            <div>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#6845FF] dark:text-[#C8BBFF]">
                FAQ
              </span>
              <h2 className="font-studio font-normal text-[36px] sm:text-[52px] tracking-[-0.035em] leading-[1.05] mt-2">
                Frequently asked <em className="font-editorial text-[1.08em]">questions.</em>
              </h2>
            </div>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[#6845FF] transition-colors"
            >
              <span>View all FAQs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="border-t border-[var(--border-color)]">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="border-b border-[var(--border-color)]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 sm:py-7 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-lg sm:text-2xl font-normal tracking-tight text-[var(--text-main)] group-hover:text-[#6845FF] transition-colors">
                      {faq.question}
                    </span>
                    <span className="shrink-0 w-10 h-10 rounded-full border border-[var(--border-color)] inline-flex items-center justify-center text-[var(--text-main)] group-hover:border-[#6845FF] group-hover:text-[#6845FF] transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? "max-h-72 pb-7 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-[15px] sm:text-[16px] text-[var(--text-muted)] leading-relaxed max-w-[780px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. FINAL CTA + FUNCTIONAL ENQUIRY FORM */}
      <section
        id="start-project"
        className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-10 bg-[#DCD5FF] text-[#101014] overflow-hidden"
      >
        {/* Subtle decorative orbital visuals */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute -right-24 -top-20 w-[340px] h-[340px] rounded-full border border-[#101014]/10"
        />
        <div
          aria-hidden="true"
          className="hidden xl:block pointer-events-none absolute right-14 top-16 w-[110px] aspect-[3/4] rounded-[20px] overflow-hidden opacity-90 shadow-xl rotate-6"
        >
          <Image src="/orbit/orbit-03-ai.jpg" alt="" fill sizes="120px" className="object-cover" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Closing Headline */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#101014]/70">
              Start Your Next Orbit
            </span>
            <h2 className="font-studio font-normal text-[44px] sm:text-[62px] lg:text-[68px] leading-[0.98] tracking-[-0.04em]">
              Ready to enter
              <br />
              your next <em className="font-editorial text-[1.08em]">orbit?</em>
            </h2>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#101014]/75 max-w-[420px]">
              Tell us what you&apos;re building, where you&apos;re stuck or where you want to
              grow.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/drift-audit"
                className="group inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-white text-[#101014] text-sm font-medium hover:bg-[#101014] hover:text-white transition-colors"
              >
                <span>Get your free Drift Audit</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="mailto:hello@orbiverse.co"
                className="inline-flex items-center h-[48px] px-5 rounded-full border border-[#101014]/20 text-sm font-medium text-[#101014] hover:bg-white/60 transition-colors"
              >
                hello@orbiverse.co
              </a>
            </div>
          </div>

          {/* Right Functional Project Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F7F3] rounded-[32px] p-6 sm:p-10 shadow-[0_24px_60px_rgba(16,16,20,0.08)] border border-white/80">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#6845FF] mx-auto" />
                <h3 className="text-2xl sm:text-3xl font-medium tracking-tight">
                  Enquiry received.
                </h3>
                <p className="text-[15px] text-[#64646F] max-w-[420px] mx-auto">
                  Thank you for reaching out. Our team in Hyderabad will review your details and
                  get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center h-11 px-6 rounded-full bg-[#101014] text-white text-sm font-medium cursor-pointer"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full h-12 px-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                      Business Email *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full h-12 px-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                      Company / Website
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="company.com"
                      className="w-full h-12 px-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                      Services Required
                    </span>
                    <select
                      value={services}
                      onChange={(e) => setServices(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF]"
                    >
                      <option>Technology &amp; Marketing</option>
                      <option>Web / App Development</option>
                      <option>Performance Marketing &amp; Paid Ads</option>
                      <option>SEO, AEO &amp; GEO</option>
                      <option>Brand Identity &amp; UI/UX</option>
                      <option>AI &amp; CRM Automation</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                    Estimated Budget
                  </span>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF]"
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[#64646F] mb-1.5 block">
                    Project Details
                  </span>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share your goals, timeline, or current bottleneck..."
                    className="w-full p-4 rounded-xl bg-white border border-black/10 text-[#101014] text-sm focus:outline-none focus:border-[#6845FF] resize-none"
                  />
                </label>

                {errorMsg && (
                  <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full bg-[#101014] text-white text-sm font-medium hover:bg-[#6845FF] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span>{submitting ? "Sending..." : "Start a project"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 16. OVERSIZED WORDMARK FOOTER */}
      <footer className="relative w-full bg-[#0B0B10] text-[#F7F7FA] pt-16 sm:pt-24 pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pb-14 border-b border-white/10">
            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#AAAAB8] mb-4">
                Expertise
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#technology" className="hover:text-[#C8BBFF] transition-colors">Technology</a></li>
                <li><a href="#marketing" className="hover:text-[#C8BBFF] transition-colors">Marketing</a></li>
                <li><a href="#ai-automation" className="hover:text-[#C8BBFF] transition-colors">AI &amp; Automation</a></li>
                <li><Link href="/services" className="hover:text-[#C8BBFF] transition-colors">All Services</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#AAAAB8] mb-4">
                Studio
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#work" className="hover:text-[#C8BBFF] transition-colors">Work</a></li>
                <li><a href="#about" className="hover:text-[#C8BBFF] transition-colors">About</a></li>
                <li><a href="#process" className="hover:text-[#C8BBFF] transition-colors">Process</a></li>
                <li><Link href="/contact" className="hover:text-[#C8BBFF] transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#AAAAB8] mb-4">
                Social
              </p>
              <ul className="space-y-2.5 text-sm">
                <li><a href="https://linkedin.com/company/orbiverse-co" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8BBFF] transition-colors">LinkedIn</a></li>
                <li><a href="https://instagram.com/orbiverse.co" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8BBFF] transition-colors">Instagram</a></li>
                <li><a href="https://youtube.com/@orbiverse-co" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8BBFF] transition-colors">YouTube</a></li>
                <li><a href="https://facebook.com/orbiverse.co" target="_blank" rel="noopener noreferrer" className="hover:text-[#C8BBFF] transition-colors">Facebook</a></li>
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#AAAAB8] mb-4">
                  Direct
                </p>
                <a href="mailto:hello@orbiverse.co" className="text-sm font-medium hover:text-[#C8BBFF] transition-colors block">
                  hello@orbiverse.co
                </a>
                <p className="text-sm text-[#AAAAB8] mt-1.5 leading-snug">
                  Hyderabad, India
                  <br />
                  Working worldwide.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                className="self-start inline-flex items-center gap-2 h-10 px-4 rounded-full border border-white/15 text-xs font-mono-tech uppercase tracking-wider hover:bg-[#947AFF] hover:border-[#947AFF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Oversized Viewport-Width Wordmark */}
          <div className="py-8 sm:py-12 select-none overflow-hidden">
            <p className="font-studio font-medium uppercase tracking-[-0.055em] leading-[0.82] text-center text-[#F7F7FA] text-[15vw] lg:text-[14vw] whitespace-nowrap">
              ORBIVERSE
            </p>
          </div>

          {/* Bottom Legal Line */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#AAAAB8]">
            <p>&copy; 2026 Orbiverse Media &amp; Strategy LLP.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
