import React from "react";
import type { Metadata } from "next";
import ServicesDirectoryClient from "@/components/ServicesDirectoryClient";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Growth Marketing Services for Scalable Brands | Orbiverse",
  description:
    "A team of marketers who build scalable businesses and keep them growing, with ads, SEO, AEO, CRO, branding, web and AI automation. Get your growth plan.",
  keywords: [
    "growth marketing agency",
    "digital marketing agency India",
    "360 digital marketing company",
    "full-service digital agency",
  ],
  alternates: {
    canonical: "https://www.orbiverse.co/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.orbiverse.co/services",
    title: "Growth Marketing Services for Scalable Brands | Orbiverse",
    description:
      "A team of marketers who build scalable businesses and keep them growing, with ads, SEO, AEO, CRO, branding, web and AI automation. Get your growth plan.",
    images: [
      {
        url: "/0rbb.png",
        width: 512,
        height: 512,
        alt: "Orbiverse Growth Marketing Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Marketing Services for Scalable Brands | Orbiverse",
    description:
      "A team of marketers who build scalable businesses and keep them growing, with ads, SEO, AEO, CRO, branding, web and AI automation. Get your growth plan.",
    images: ["/0rbb.png"],
  },
};

const COLLECTION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Growth Marketing Services for Businesses That Want to Scale",
      description:
        "A team of marketers who build scalable businesses and keep them growing, with ads, SEO, AEO, CRO, branding, web and AI automation.",
      url: "https://www.orbiverse.co/services",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: servicesData.map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: s.title,
          url: `https://www.orbiverse.co/services/${s.id}`,
        })),
      },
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
          name: "Services",
          item: "https://www.orbiverse.co/services",
        },
      ],
    },
  ],
};

export default function ServicesDirectoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_JSON_LD) }}
      />
      <ServicesDirectoryClient />
    </>
  );
}
