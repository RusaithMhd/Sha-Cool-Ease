export const siteConfig = {
  brandName: "SHA CoolEase LTD",
  legalName: "SHA CoolEase LTD",
  tagline: "ENGINEERING BELOW ZERO.",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://shacoolease.co.uk",
  market: "United Kingdom",
  locale: "en-GB",
  // Official corporate and sales contact details
  contact: {
    email: "sales@shacoolease.co.uk",
    emailHref: "mailto:sales@shacoolease.co.uk",
    telephone: "07495 786293",
    telephoneIntl: "+44 7495 786293",
    telephoneHref: "tel:+447495786293",
    whatsappNumber: "447495786293",
    whatsappHref: "https://wa.me/447495786293",
    address: "United Kingdom (Registered office details pending client confirmation)",
    serviceCoverage:
      "Commercial and industrial refrigeration engineering across the United Kingdom",
  },
  navLinks: [
    { label: "About", href: "/about" },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Industries", href: "/industries" },
    { label: "Projects", href: "/projects" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
