import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { buildOrganizationJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: "SHA CoolEase LTD | Remote Chillers, Cold Rooms & Refrigeration Engineering",
    template: "%s | SHA CoolEase LTD",
  },
  description:
    "SHA CoolEase LTD provides remote chillers, cold rooms and commercial refrigeration engineering solutions, including system design, installation and commissioning across the UK.",
  keywords: [
    "Remote chillers UK",
    "Commercial cold rooms",
    "Walk-in chillers and freezers",
    "Commercial refrigeration engineering",
    "Industrial refrigeration UK",
    "Refrigeration installation and maintenance",
  ],
  openGraph: {
    title: "SHA CoolEase LTD — Engineering Below Zero",
    description:
      "Complete refrigeration solutions engineered for commercial and industrial businesses across the United Kingdom.",
    url: siteConfig.domain,
    siteName: siteConfig.brandName,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/assets/logo/hero/Sleek Graphite Refrigerated Display Cabinet.png",
        width: 1774,
        height: 887,
        alt: "SHA CoolEase LTD front-facing graphite remote multideck chiller",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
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
      className={`${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-pure text-ice antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-[4px] focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />

        <CookieBanner />
      </body>
    </html>
  );
}
