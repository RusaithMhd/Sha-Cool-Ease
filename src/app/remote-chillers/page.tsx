import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Remote Chillers — Commercial Retail & Supermarket Refrigeration",
  description:
    "Remote multideck chillers, glass-door display cabinets, centralised refrigeration systems and external condensing units for UK retail environments.",
  path: "/remote-chillers",
});

const REMOTE_CHILLER_TYPES = [
  {
    title: "Open-Front Multideck Chillers",
    description:
      "Unrestricted product access for high-turnover chilled food, dairy, fresh produce, sandwiches and beverages in supermarkets and convenience stores.",
  },
  {
    title: "Glass-Door Remote Multidecks",
    description:
      "Enclosed remote display cabinets designed to stabilise aisle ambient temperatures and reduce thermal losses across retail aisles.",
  },
  {
    title: "Remote Display & Serve-Over Cabinets",
    description:
      "Specialist remote chilled display units for delis, butcheries, fresh counter zones and structured retail merchandising.",
  },
  {
    title: "Remote Condensing Units & Packs",
    description:
      "External condensing units or plant-room compressor racks engineered to match cabinet evaporator loads and site noise constraints.",
  },
  {
    title: "Insulated Pipework & Controls",
    description:
      "Brazed copper refrigeration pipework, electronic expansion control and temperature monitoring tailored to the store layout.",
  },
  {
    title: "Installation & Commissioning",
    description:
      "Complete mechanical installation, pressure testing, evacuation, refrigerant charging and formal handover testing.",
  },
];

const SYSTEM_FLOW = [
  {
    step: "01",
    title: "Remote Display Cabinet",
    detail: "Open-front or glass-door multideck chiller housing the retail display evaporator.",
  },
  {
    step: "02",
    title: "Refrigeration Pipework",
    detail: "Insulated brazed copper suction and liquid lines routed between sales floor and plant.",
  },
  {
    step: "03",
    title: "External Condensing System",
    detail: "Outdoor condensing unit or plant-room pack rejecting heat outside the retail space.",
  },
  {
    step: "04",
    title: "Control & Monitoring",
    detail: "Electronic temperature control, defrost management and alarm integration.",
  },
];

const REMOTE_CHILLER_FAQS: FaqItem[] = [
  {
    question: "Why choose remote chillers instead of plug-in integral cabinets?",
    answer:
      "Remote chillers move the compressor and condenser outside the retail sales area. This reduces ambient heat rejection in the store, lowers floor noise and frees internal merchandising capacity.",
  },
  {
    question: "Can SHA CoolEase install both cabinets and external condensing equipment?",
    answer:
      "Yes. We coordinate the display cabinets, insulated refrigeration pipework, external condensing units or packs, electrical controls, installation and commissioning.",
  },
  {
    question: "What factors determine condensing unit and pipework sizing?",
    answer:
      "Sizing depends on total cabinet cooling duty, operating temperature class, pipework run length, elevation change and available external plant space — all assessed during site survey.",
  },
  {
    question: "Do you maintain and service existing remote retail refrigeration?",
    answer:
      "Yes. We provide preventive coil cleaning, leak checks, control diagnostics and corrective engineering support for commercial retail installations.",
  },
];

export default function RemoteChillersPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Remote Chillers", path: "/remote-chillers" },
  ]);
  const serviceJsonLd = buildServiceJsonLd(
    "Remote Chillers — Commercial Retail Refrigeration",
    "Remote multideck chillers, glass-door display refrigeration and external condensing systems across the UK.",
    "/remote-chillers"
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
        eyebrow="Primary Division 01 · Remote Chillers"
        title="Remote Chiller Solutions for Commercial Retail"
        description="Open-front and glass-door remote multideck chillers, external condensing systems, insulated pipework and turnkey commissioning for supermarkets, convenience stores and retail environments."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Remote Chillers" },
        ]}
      />

      {/* Overview Split */}
      <section id="supermarket-retail" className="bg-pure section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="display-section text-ice">
                Centralised Retail Cooling Engineered for Reliability
              </h2>
              <p className="body text-silver">
                In modern grocery and retail environments, remote refrigeration separates the display
                cabinet on the shop floor from the compressor and heat-rejection equipment outside.
                This improves shopping comfort, protects fresh food stability and simplifies plant
                servicing.
              </p>
              <ul className="space-y-2.5 text-sm text-silver">
                {[
                  "Efficient use of retail display footprint with quieter aisles",
                  "Reduced unwanted heat load inside air-conditioned store interiors",
                  "Scalable centralised pack or multi-split condensing configurations",
                  "End-to-end engineering, pipework installation and commissioning",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/request-a-quote?service=Remote%20Chillers"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
                >
                  <span>Request a Remote Chiller Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-gunmetal bg-charcoal">
                <Image
                  src="/assets/images/production/r08-retail-refrigerated-display-cases.webp"
                  alt="Commercial remote multideck and glass-door chilled display cabinets in retail store"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Static System Architecture Diagram */}
      <section id="condensing-systems" className="border-t border-gunmetal bg-charcoal section-space">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">How a Remote Chiller System Connects</h2>
            <p className="body text-silver">
              System designs vary by store layout, cabinet duty and external plant location.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {SYSTEM_FLOW.map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-gunmetal bg-pure p-5 space-y-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  Step {item.step}
                </span>
                <h3 className="text-base font-semibold text-ice">{item.title}</h3>
                <p className="text-sm leading-relaxed text-silver">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Configurations Grid */}
      <section id="cabinet-configurations" className="border-t border-gunmetal bg-pure section-space">
        <div className="container-editorial space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">Remote Chiller Configurations &amp; Scope</h2>
            <p className="body text-silver">
              Complete retail display and condensing solutions tailored to site conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REMOTE_CHILLER_TYPES.map((item) => (
              <div
                key={item.title}
                className="rounded-[8px] border border-gunmetal bg-charcoal p-6 space-y-2"
              >
                <h3 className="text-lg font-semibold text-ice">{item.title}</h3>
                <p className="text-sm leading-relaxed text-silver">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        items={REMOTE_CHILLER_FAQS}
        title="Remote Chiller Questions"
        description="Practical guidance on specifying, installing and maintaining remote retail refrigeration."
      />
    </>
  );
}
