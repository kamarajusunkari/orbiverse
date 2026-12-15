import React from "react";
import type { Metadata } from "next";
import ContactPageClient from "@/components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Us | Get Your Growth Plan | Orbiverse",
  description:
    "Reach out to Orbiverse Media & Strategy LLP in Hyderabad. Tell us about your growth marketing, web development, SEO, or AI automation project.",
  alternates: {
    canonical: "https://www.orbiverse.co/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.orbiverse.co/contact",
    title: "Contact Us | Get Your Growth Plan | Orbiverse",
    description:
      "Reach out to Orbiverse Media & Strategy LLP. Tell us about your project & ideas and let's scale together.",
    images: [
      {
        url: "/0rbb.png",
        width: 512,
        height: 512,
        alt: "Contact Orbiverse Media & Strategy LLP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Get Your Growth Plan | Orbiverse",
    description:
      "Reach out to Orbiverse Media & Strategy LLP. Tell us about your project & ideas and let's scale together.",
    images: ["/0rbb.png"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
