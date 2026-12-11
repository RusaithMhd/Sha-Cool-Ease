import { PageHero } from "@/components/layout/PageHero";
import { ServicesIndexSection } from "@/components/sections/ServicesIndexSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Refrigeration Services — Commercial & Industrial UK",
  description:
    "Explore SHA CoolEase LTD commercial refrigeration, industrial cooling, cold room solutions, installation, maintenance and energy-efficiency engineering.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Services / Engineering portfolio"
        title="Refrigeration services, engineered for the work they do."
        description="Six specialised disciplines spanning specification, clean mechanical installation, commissioning and lifecycle maintenance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <ServicesIndexSection />
    </>
  );
}
