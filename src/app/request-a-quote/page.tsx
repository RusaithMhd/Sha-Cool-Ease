import { PageHero } from "@/components/layout/PageHero";
import { MultiStepQuoteForm } from "@/components/forms/MultiStepQuoteForm";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Request a Quote — Refrigeration Engineering UK",
  description:
    "Submit a structured quotation enquiry for commercial refrigeration, industrial cooling, cold rooms or servicing in the United Kingdom.",
  path: "/request-a-quote",
});

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; industry?: string }>;
}) {
  const sp = await searchParams;
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Request a Quote", path: "/request-a-quote" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Quotation / Project brief"
        title="Request a quote."
        description="Complete the three-stage specification brief below so our engineering team can assess duty requirements, location and scheduling."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <MultiStepQuoteForm defaultService={sp.service} defaultIndustry={sp.industry} />
        </div>
      </section>
    </>
  );
}
