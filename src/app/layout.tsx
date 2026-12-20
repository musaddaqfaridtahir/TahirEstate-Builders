import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import { SITE_CONFIG } from "@/data/unionTownData";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domainUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default:
      "Tahir Brothers Estate & Builders | Union Town Lahore Official Sales & Construction",
    template: "%s | Tahir Brothers Estate & Builders",
  },
  description:
    "Official real estate consultancy & builders for Union Town Lahore (LDA Approved) on Main Abdul Sattar Edhi Road & 150-ft Pine Avenue. Led by Managing Director Hafiz Ahmad Raza — 3, 5, 10 Marla, 1 Kanal Residential & Union Downtown Commercial 2-Year Payment Plans, Master Plan & Turnkey Construction.",
  keywords: [
    "Union Town Lahore",
    "Union Town Lahore Payment Plan 2026",
    "Union Town Master Plan",
    "Union Town Pine Avenue Commercial",
    "Union Town Abdul Sattar Edhi Road",
    "Union Downtown Lahore",
    "Tahir Brothers Estate and Builders",
    "Hafiz Ahmad Raza Union Town",
    "Union Developers Lahore",
    "LDA Approved Plots Lahore",
    "5 Marla Plot Union Town Lahore",
    "House Construction Union Town Lahore",
  ],
  authors: [{ name: "Tahir Brothers Estate & Builders" }],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_CONFIG.domainUrl,
    siteName: "Tahir Brothers Estate & Builders",
    title:
      "Tahir Brothers Estate & Builders — Union Town Lahore Plots, Payment Plans & Construction",
    description:
      "LDA-Approved 3, 5, 10 Marla, 1 Kanal Residential & Union Downtown Commercial Plots on 2-Year Payment Plans. Direct Advisory by Managing Director Hafiz Ahmad Raza.",
    images: [
      {
        url: "/images/promo-poster.webp",
        width: 1280,
        height: 720,
        alt: "Union Town Lahore — Tahir Brothers Estate & Builders",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tahir Brothers Estate & Builders | Union Town Lahore",
    description:
      "Official Union Town Lahore 2-Year Payment Plans, Interactive Master Plan & Turnkey Construction.",
    images: ["/images/promo-poster.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_CONFIG.brandName,
    description:
      "Authorized real estate consultancy and construction firm specializing in Union Town Lahore (LDA Approved) residential plots, Union Downtown commercial plots, and turnkey house construction.",
    url: SITE_CONFIG.domainUrl,
    telephone: SITE_CONFIG.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.officeAddressShort,
      addressLocality: "Lahore",
      addressRegion: "Punjab",
      addressCountry: "PK",
    },
    areaServed: "Lahore, Pakistan",
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.mdName,
      jobTitle: SITE_CONFIG.mdTitle,
    },
    openingHours: "Mo-Su 10:00-21:00",
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory-50 text-navy-900 font-sans antialiased selection:bg-gold-500 selection:text-navy-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <TopBar />
        <Header />
        <main className="flex-grow">{children}</main>
      </body>
    </html>
  );
}
