import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { CinematicLoader } from "@/components/layout/CinematicLoader";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "SHA CoolEase LTD - Engineering below zero | UK Refrigeration Engineering",
    template: "%s | SHA CoolEase LTD",
  },
  description:
    "Commercial and industrial refrigeration engineering, cold room solutions, installation and maintenance across the United Kingdom by SHA CoolEase LTD.",
  keywords: [
    "Refrigeration engineering UK",
    "Commercial refrigeration",
    "Industrial refrigeration engineering",
    "Cold room installation",
    "Refrigeration maintenance",
    "Commercial cooling solutions",
  ],
  openGraph: {
    title: "SHA CoolEase LTD - Engineering below zero",
    description:
      "Commercial and industrial refrigeration engineering designed around reliability, efficiency and performance.",
    url: siteConfig.domain,
    siteName: siteConfig.brandName,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/images/hero/hero-refrigeration-compressor.webp",
        width: 1920,
        height: 1080,
        alt: "SHA CoolEase LTD twin-screw industrial refrigeration compressor assembly",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#082238",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-pure text-ice antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-[8px] focus:border focus:border-ice focus:bg-pure focus:px-4 focus:py-2 focus:text-sm focus:text-ice"
        >
          Skip to main content
        </a>

        <CinematicLoader />

        <SmoothScrollProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </SmoothScrollProvider>

        <CookieBanner />
      </body>
    </html>
  );
}
