import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { EQUIPMENT_SHOWCASE } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Complete Refrigeration Solutions",
  description:
    "Explore SHA CoolEase LTD's full range of remote chillers, walk-in cold rooms, industrial compressors, condensers, evaporators, heat exchangers and control systems.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Solutions", path: "/solutions" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageHero
        eyebrow="Complete Solutions Portfolio"
        title="Complete Commercial & Industrial Refrigeration Solutions"
        description="Centred around Remote Chillers and Cold Rooms while retaining full capability across condensing packs, evaporators, heat exchangers, expansion control and bespoke plant."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Solutions" },
        ]}
      />

      <section className="bg-pure section-space">
        <div className="container-editorial space-y-12">
          {/* Primary Pillars */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-[8px] border border-gunmetal bg-charcoal p-6 space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-pure">
                <Image
                  src="/assets/images/production/r08-retail-refrigerated-display-cases.webp"
                  alt="Remote multideck retail chillers"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  Primary Division 01
                </span>
                <h2 className="display-sub text-ice">Remote Chillers</h2>
                <p className="body text-silver">
                  Open-front and glass-door multidecks, serve-over display cabinets and centralised
                  external condensing systems for retail and supermarkets.
                </p>
              </div>
              <Link
                href="/remote-chillers"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-navy"
              >
                <span>Explore Remote Chillers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-[8px] border border-gunmetal bg-charcoal p-6 space-y-4">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] bg-pure">
                <Image
                  src="/assets/images/production/r02-walk-in-cold-room-solution.webp"
                  alt="Commercial walk-in cold room"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  Primary Division 02
                </span>
                <h2 className="display-sub text-ice">Cold Rooms</h2>
                <p className="body text-silver">
                  Walk-in chillers, freezer rooms, modular cold storage, insulated panels, doors,
                  monoblock and split refrigeration systems.
                </p>
              </div>
              <Link
                href="/cold-rooms"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-navy"
              >
                <span>Explore Cold Rooms</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* All Verified Equipment Categories */}
          <div className="space-y-6 border-t border-gunmetal pt-10">
            <h2 className="display-section text-ice">Refrigeration Plant &amp; Component Categories</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EQUIPMENT_SHOWCASE.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-pure"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-charcoal">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-semibold text-ice">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-silver">{item.summary}</p>
                    </div>
                    <Link
                      href={`/request-a-quote?service=Refrigeration%20Engineering`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
                    >
                      <span>Enquire about {item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
