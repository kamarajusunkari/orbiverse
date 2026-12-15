import React from "react";
import type { Metadata } from "next";
import FaqPageClient from "@/components/FaqPageClient";
import { ALL_FAQS } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Orbiverse",
  description:
    "Answers to every question about Orbiverse's growth marketing sprints, paid ads, CRO, SEO, AEO & GEO, web development, CRM automation, and pricing.",
  alternates: {
    canonical: "https://www.orbiverse.co/faq",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.orbiverse.co/faq",
    title: "Frequently Asked Questions | Orbiverse",
    description:
      "Clear answers on Orbiverse's growth sprints, tracking architecture, deliverables, and engagements.",
    images: [
      {
        url: "/0rbb.png",
        width: 512,
        height: 512,
        alt: "Orbiverse Frequently Asked Questions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Orbiverse",
    description:
      "Clear answers on Orbiverse's growth sprints, tracking architecture, deliverables, and engagements.",
    images: ["/0rbb.png"],
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: ALL_FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.orbiverse.co",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "FAQ",
          item: "https://www.orbiverse.co/faq",
        },
      ],
    },
  ],
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <FaqPageClient />
    </>
  );
}
