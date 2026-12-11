import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.domain}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.brandName}`,
      description,
      url,
      siteName: siteConfig.brandName,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: "/assets/images/hero/hero-skid.webp",
          width: 1920,
          height: 1080,
          alt: "SHA CoolEase LTD Industrial Refrigeration Skid Engineering",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.brandName}`,
      description,
      images: ["/assets/images/hero/hero-skid.webp"],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.legalName,
    alternateName: siteConfig.brandName,
    url: siteConfig.domain,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.telephoneIntl,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.contact.telephoneIntl,
      email: siteConfig.contact.email,
      contactType: "sales",
      areaServed: "GB",
      availableLanguage: "en-GB",
    },
    description:
      "Commercial and industrial refrigeration engineering, cold room solutions, installation and maintenance in the United Kingdom.",
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
  };
}

export function buildServiceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteConfig.domain}${path}`,
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.domain,
    },
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.domain}${item.path}`,
    })),
  };
}
