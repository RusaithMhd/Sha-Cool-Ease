import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CYCLE_STAGES, EQUIPMENT_SHOWCASE, SERVICES } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Precision Refrigeration Engineering — Design, Installation & Maintenance",
  description:
    "Commercial and industrial refrigeration engineering across the UK: technical consultation, load assessment, installation, commissioning, maintenance and energy optimisation.",
  path: "/engineering",
});

export default function EngineeringPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Engineering", path: "/engineering" },
  ]);
  const serviceJsonLd = buildServiceJsonLd(
    "Precision Refrigeration Engineering",
    "Commercial and industrial refrigeration system design, installation, commissioning and lifecycle maintenance.",
    "/engineering"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <PageHero
        eyebrow="Primary Division 03 · Refrigeration Engineering"
        title="Precision Refrigeration Engineering"
        description="From initial system design and heat-load assessment to mechanical installation, commissioning, fault diagnostics and lifecycle maintenance across UK commercial and industrial sites."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Engineering" },
        ]}
      />

      {/* Services Overview */}
      <section className="bg-pure section-space">
        <div className="container-editorial space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <h2 className="display-section text-ice">Engineering Disciplines &amp; Services</h2>
              <p className="body text-silver">
                Every verified engineering capability delivered across remote chillers, cold rooms,
                retail stores and industrial plant rooms.
              </p>
            </div>
            <Link
              href="/request-a-quote?service=Refrigeration%20Engineering"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
            >
              <span>Contact an Engineer</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-charcoal"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-pure">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-ice">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-silver">{service.summary}</p>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Static 4-Stage Refrigeration Cycle Reference */}
      <section className="border-t border-gunmetal bg-charcoal section-space">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">The Refrigeration Cycle in Practice</h2>
            <p className="body text-silver">
              Core thermodynamic stages balanced during every installation and commissioning project.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CYCLE_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-[8px] border border-gunmetal bg-pure p-5 space-y-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  {stage.step} · {stage.process}
                </span>
                <h3 className="text-base font-semibold text-ice">{stage.title}</h3>
                <p className="text-sm leading-relaxed text-silver">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Categories */}
      <section className="border-t border-gunmetal bg-pure section-space">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">System Components &amp; Plant Hardware</h2>
            <p className="body text-silver">
              Key mechanical and control subsystems specified, installed and serviced by SHA CoolEase
              LTD.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_SHOWCASE.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-charcoal"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-pure">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-semibold text-ice">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-silver">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
