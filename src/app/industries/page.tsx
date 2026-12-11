import { PageHero } from "@/components/layout/PageHero";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industries Served — Commercial & Industrial Sectors UK",
  description:
    "Explore UK refrigeration applications across Food & Beverage, Retail, Hospitality, Cold Storage, Logistics, Manufacturing and Healthcare.",
  path: "/industries",
});

export default function IndustriesPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="SECTORS // UK APPLICATIONS"
        title="Refrigeration engineering across 7 sectors."
        description="Tailored refrigeration and cold-room systems matched to the thermal profile, hygiene demands and duty cycle of seven core UK industries."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      />
      <IndustriesSection showIntroduction={false} />
    </>
  );
}
