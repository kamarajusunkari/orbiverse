"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientsSection from "@/components/ClientsSection";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  Plus,
} from "lucide-react";

const PROJECT_TYPES = [
  "Performance Marketing & Paid Ads",
  "Conversion Rate Optimization (CRO)",
  "Technical SEO & Search Authority",
  "Brand Positioning & Creative",
  "Autonomous AI & CRM Automation",
  "Full-Stack Web & Next.js Development",
  "UI/UX Product Design & Systems",
  "AEO & GEO – AI Search Visibility",
  "E-Commerce & Digital Storefront",
];

const CONTACT_FAQS = [
  {
    q: "Do you only work with startups?",
    a: "No. We partner with ambitious D2C & e-commerce brands, education & franchising groups, real estate developers, B2B lead-generation teams, and scaling enterprises.",
  },
  {
    q: "Can I hire you just for web development or marketing, not both?",
    a: "Yes. While our full-funnel retainers unite both, you can engage us for a standalone Next.js/Shopify build, UI/UX overhaul, or a dedicated performance marketing & SEO sprint.",
  },
  {
    q: "How long does a typical project or sprint take?",
    a: "Most tracking, audit, and landing page sprints launch within 7 to 14 days. Full-stack web platforms or multi-channel growth builds typically ship in 3 to 6 weeks.",
  },
  {
    q: "How does your pricing work?",
    a: "We offer transparent milestone-based project scopes for web/design builds and monthly performance retainers aligned to clear pipeline and revenue KPIs.",
  },
  {
    q: "What tools or tech stack do you use?",
    a: "On the engineering side: Next.js, React, TypeScript, Tailwind CSS, Shopify, and WordPress. On growth: Meta Ads, Google Ads, GA4, GTM, HubSpot, Salesforce, and server-side CAPI.",
  },
  {
    q: "Can I meet or speak with your team before committing?",
    a: "Absolutely. Once you submit this form, our senior growth strategists and engineers review your links and schedule a 30-minute walkthrough tailored to your goals.",
  },
];

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    projectType: "",
    countryCode: "+91",
    phone: "",
    brandLinks: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
      const res = await fetch("/api/drift-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email: formData.email,
          phone: `${formData.countryCode} ${formData.phone}`.trim(),
          website: formData.brandLinks,
          bottleneck: formData.projectType || "General Inquiry",
          notes: formData.message,
          source: "contact-page",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setIsSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please email hello@orbiverse.co directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900">
      {/* Same Website Header */}
      <Navbar />

      {/* Main Content (Same 1400px Container Width) */}
      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-20 flex-grow">
        {/* Intro Heading */}
        <div className="mb-8 sm:mb-10">
          <h1 className="font-heading font-black text-4xl sm:text-5xl tracking-tight text-slate-950 mb-3">
            Reach out
          </h1>
          <p className="text-sm sm:text-base text-slate-500">
            We&apos;d love to hear about your project &amp; ideas. Let&apos;s create something amazing together!
          </p>
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 mt-6">
            How Can We Help You?
          </h2>
        </div>

        {/* Form Card */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] space-y-5">
              {/* Row 1: First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    First Name*
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Last Name*
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 2: Email & Project Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Email*
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Project Type*
                  </label>
                  <select
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 outline-none transition-all cursor-pointer"
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Row 3: Phone Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Phone Number*
                </label>
                <div className="flex items-center rounded-xl bg-slate-100/80 border border-transparent focus-within:border-[#101063] focus-within:bg-white transition-all overflow-hidden">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    aria-label="Country code"
                    className="pl-3.5 pr-2 py-3 bg-transparent text-xs sm:text-sm font-semibold text-slate-700 outline-none border-r border-slate-200/80 cursor-pointer"
                  >
                    <option value="+91">IN +91</option>
                    <option value="+1">US +1</option>
                    <option value="+44">UK +44</option>
                    <option value="+971">AE +971</option>
                    <option value="+65">SG +65</option>
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="000 000 0000"
                    className="w-full px-3.5 py-3 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                  />
                </div>
              </div>

              {/* Row 4: Brand Name or Links */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Your Brand Name or Links if any.*
                </label>
                <input
                  type="text"
                  name="brandLinks"
                  required
                  value={formData.brandLinks}
                  onChange={handleChange}
                  placeholder="Add Links or mention Brand Name."
                  className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                />
              </div>

              {/* Row 5: Message */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Message*
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Mention your requirements here in brief."
                  className="w-full px-4 py-3 rounded-xl bg-slate-100/80 border border-transparent focus:border-[#101063] focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-none"
                />
              </div>

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                  {errorMessage}
                </div>
              )}

              <p className="text-center text-xs sm:text-sm font-medium text-slate-600 pt-1">
                Once you submit the form, our senior team will review your brief and follow up within 24–48 hours.
              </p>
            </div>

            {/* Full-Width Pill Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-slate-900 hover:bg-[#101063] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 sm:p-12 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-heading font-black text-2xl text-slate-950 mb-2">
              Message Received!
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-6">
              Thanks, {formData.firstName}. We&apos;ve received your inquiry for{" "}
              <span className="font-semibold text-slate-900">
                {formData.projectType || "your project"}
              </span>{" "}
              and will reach out shortly from{" "}
              <span className="font-semibold text-[#101063]">hello@orbiverse.co</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  firstName: "",
                  lastName: "",
                  email: "",
                  projectType: "",
                  countryCode: "+91",
                  phone: "",
                  brandLinks: "",
                  message: "",
                });
              }}
              className="px-6 py-2.5 rounded-full text-xs font-bold bg-slate-900 text-white hover:bg-[#101063] transition-colors cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        )}

        {/* Map & Contact Details */}
        <section className="mt-10 sm:mt-12">
          <div className="relative w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xs">
            <iframe
              title="Orbiverse Hyderabad Location"
              src="https://www.google.com/maps?q=Hyderabad,+Telangana,+India&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href="https://maps.google.com/?q=Hyderabad,+Telangana,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200 text-xs font-semibold text-[#101063] shadow-xs hover:bg-white transition-colors"
            >
              <span>Open in Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="mt-5 space-y-2 text-xs sm:text-sm text-slate-700">
            <p className="flex items-center gap-2 font-medium">
              <MapPin className="w-4 h-4 text-[#101063] flex-shrink-0" />
              <span>Orbiverse Media &amp; Strategy LLP · Hyderabad, Telangana, India (Working Worldwide)</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#101063] flex-shrink-0" />
              <a
                href="mailto:hello@orbiverse.co"
                className="font-semibold text-slate-900 underline hover:text-[#101063] transition-colors"
              >
                hello@orbiverse.co
              </a>
            </p>
          </div>
        </section>

        {/* Editorial Partnership Banner Image above Partner Clients (Section Width, 80% Opacity) */}
        <section className="mt-12 sm:mt-16">
          <div className="relative w-full h-56 sm:h-80 md:h-96 rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs bg-white">
            <img
              src="/Reaching Hands with Blue Ribbon.png"
              alt="Orbiverse Client Partnerships and Collaboration"
              loading="lazy"
              className="w-full h-full object-cover object-center opacity-80"
            />
          </div>
        </section>

        {/* Client Logos Marquee (Black & White Editorial Strip) */}
        <section className="mt-6 sm:mt-8">
          <ClientsSection />
        </section>

        {/* FAQ It Up! Section */}
        <section className="mt-6 sm:mt-10 pt-12 border-t border-slate-200/80">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
            {/* Left Column */}
            <div className="md:col-span-5">
              <h2 className="font-heading font-black text-3xl sm:text-4xl tracking-tight text-slate-950 mb-3">
                FAQ It Up!
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
                Your curiosity meets our expertise — quick answers before we kick off your project.
              </p>
            </div>

            {/* Right Column Accordion */}
            <div className="md:col-span-7 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {CONTACT_FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-medium text-slate-800 group-hover:text-[#101063] transition-colors">
                        {item.q}
                      </span>
                      <span className="text-slate-500 flex-shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#101063]" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Same Website Footer */}
      <Footer />
    </div>
  );
}
