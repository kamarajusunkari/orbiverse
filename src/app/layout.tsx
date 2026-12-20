import type { Metadata } from "next";
import "./globals.css";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import CtaModal from "@/components/CtaModal";
import AiAssistantWidget from "@/components/AiAssistantWidget";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.orbiverse.co"),
  title: "Orbiverse | Marketers Who Build & Scale Businesses",
  description:
    "Brand, demand and data, run by one team that answers to one number. Orbiverse turns drift into orbit for high-growth businesses.",
  keywords: [
    "growth marketing agency",
    "performance marketing agency India",
    "digital marketing agency Hyderabad",
    "SEO and AEO agency",
    "Next.js web development company",
  ],
  alternates: {
    canonical: "https://www.orbiverse.co",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.orbiverse.co",
    siteName: "Orbiverse",
    title: "Orbiverse | Marketers Who Build & Scale Businesses",
    description:
      "Brand, demand and data, run by one team that answers to one number. Orbiverse turns drift into orbit for high-growth businesses.",
    images: [
      {
        url: "/0rbb.png",
        width: 512,
        height: 512,
        alt: "Orbiverse — Growth Marketing & Web Engineering Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbiverse | Marketers Who Build & Scale Businesses",
    description:
      "Brand, demand and data, run by one team that answers to one number. Orbiverse turns drift into orbit for high-growth businesses.",
    images: ["/0rbb.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/0rbb.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="light scroll-smooth" data-theme="light" style={{ colorScheme: "light" }}>
      <head>
        <meta name="google-site-verification" content="Pm34b14te6yib84I0Vr1gS8oUY9v4TiA543Ab6WZ9zY" />
        <meta name="color-scheme" content="light" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:ital,opsz,wght@0,14..32,300..900&family=Playfair+Display:ital,wght@0,600;1,400;1,600;1,700&family=Poppins:wght@500;600;700;800&family=Questrial&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col antialiased selection:bg-[#B0E0E6] selection:text-[#101063] bg-white text-black overflow-x-clip w-full relative"
      >
        <ScrollRevealInit />
        <CtaModal />
        {children}
        <AiAssistantWidget />
      </body>
    </html>
  );
}
