import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FaqSection, type FaqItem } from "@/components/sections/FaqSection";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cold Rooms — Walk-in Chillers, Freezer Rooms & Bespoke Storage",
  description:
    "Turnkey commercial and industrial cold rooms, walk-in chillers, freezer rooms, insulated panels, doors, monoblock and split refrigeration systems in the UK.",
  path: "/cold-rooms",
});

const COLD_ROOM_SOLUTIONS = [
  {
    id: "walk-in-chillers",
    title: "Walk-in Chillers",
    description:
      "Positive-temperature cold rooms for fresh produce, dairy, meat preparation, hospitality kitchens and temperature-sensitive retail stock.",
  },
  {
    id: "walk-in-freezers",
    title: "Walk-in Freezer Rooms",
    description:
      "Sub-zero storage rooms engineered with thicker insulated panels, heated door frames, pressure-relief valves and electric defrost evaporators.",
  },
  {
    id: "modular-bespoke",
    title: "Modular & Bespoke Cold Rooms",
    description:
      "Cam-lock modular rooms for rapid site assembly alongside bespoke L-shaped or high-bay insulated structures tailored to awkward footprints.",
  },
  {
    id: "panels-doors",
    title: "Insulated Panels & Doors",
    description:
      "Food-safe PIR/PUR insulated wall, ceiling and floor panels paired with heavy-duty hinged or sliding cold room doors and strip curtains.",
  },
  {
    id: "monoblock-split",
    title: "Monoblock & Split Systems",
    description:
      "Packaged wall/ceiling monoblock units for compact sites or remote split condensing systems where external heat rejection is required.",
  },
  {
    id: "refurbishment",
    title: "Installation & Refurbishment",
    description:
      "Complete structural erection, silicone vapour sealing, pipework, electrical control panels, commissioning and existing room refurbishment.",
  },
];

const COLD_ROOM_ARCHITECTURE = [
  { step: "01", title: "Insulated Room Structure", detail: "Wall, ceiling and floor panels sealed as a continuous thermal vapour barrier." },
  { step: "02", title: "Cold Room Door", detail: "Hinged or sliding insulated door with gaskets, lock release and frame heater on freezers." },
  { step: "03", title: "Evaporator Unit", detail: "Internal ceiling-mounted unit cooler sized for uniform airflow and defrost reliability." },
  { step: "04", title: "Condensing Equipment", detail: "External weatherproof condensing unit or packaged monoblock matched to room duty." },
  { step: "05", title: "Control Panel", detail: "Digital temperature controller, defrost scheduler, safety cut-outs and trapped-person alarm." },
];

const COLD_ROOM_FAQS: FaqItem[] = [
  {
    question: "How do panel thickness and refrigeration capacity get specified?",
    answer:
      "Panel thickness, door specification and refrigeration capacity depend on engineering assessment of your target room temperature, dimensions, ambient conditions, daily stock turnover and door-opening frequency.",
  },
  {
    question: "Should I choose a monoblock or split cold room system?",
    answer:
      "Monoblock systems simplify installation when heat rejection into the surrounding room is acceptable, while split systems place the condensing unit outdoors to avoid warming indoor kitchens or plant rooms.",
  },
  {
    question: "Can cold rooms be installed inside existing warehouse or kitchen spaces?",
    answer:
      "Yes. Modular cam-lock panels can be brought through standard access doors and assembled cleanly inside existing commercial kitchens, back-of-house areas or industrial bays.",
  },
  {
    question: "Do walk-in freezers require heated floors or pressure relief ports?",
    answer:
      "Freezer rooms require insulated floor assemblies (or sub-floor frost-heave protection where applicable), heated door perimeters and pressure-equalisation ports to protect panels during temperature pull-down.",
  },
];

export default function ColdRoomsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Cold Rooms", path: "/cold-rooms" },
  ]);
  const serviceJsonLd = buildServiceJsonLd(
    "Cold Rooms — Walk-in Chillers & Freezer Rooms",
    "Complete turnkey commercial and industrial cold rooms, walk-in chillers and freezer rooms across the UK.",
    "/cold-rooms"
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
        eyebrow="Primary Division 02 · Cold Rooms"
        title="Complete Cold Room and Freezer Room Solutions"
        description="Walk-in chillers, sub-zero freezer rooms, modular and bespoke insulated rooms, hinged or sliding doors, evaporators, condensing units and digital controls engineered for UK businesses."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cold Rooms" },
        ]}
      />

      {/* Overview Split */}
      <section className="bg-pure section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="display-section text-ice">
                Turnkey Cold Storage Tailored to Site Conditions
              </h2>
              <p className="body text-silver">
                Every cold room installation is engineered around what you store, your available
                floor area, access constraints and ambient site environment. Panel thickness,
                equipment capacity, operating temperature and defrost configuration are matched through
                engineering assessment.
              </p>
              <ul className="space-y-2.5 text-sm text-silver">
                {[
                  "Modular cam-lock rooms and bespoke site-built insulated enclosures",
                  "Walk-in chillers and sub-zero walk-in freezer rooms",
                  "Monoblock or remote split condensing unit configurations",
                  "Full installation, commissioning, temperature logging and maintenance",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/request-a-quote?service=Cold%20Rooms"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
                >
                  <span>Request a Cold Room Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-gunmetal bg-charcoal">
                <Image
                  src="/assets/images/production/r02-walk-in-cold-room-solution.webp"
                  alt="Commercial walk-in cold room with insulated panels, door and ceiling evaporator"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cold Room System Configuration */}
      <section className="border-t border-gunmetal bg-charcoal section-space">
        <div className="container-editorial space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">Complete Cold Room System Architecture</h2>
            <p className="body text-silver">
              Five integrated elements work together to maintain stable internal temperatures and
              vapour-tight efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COLD_ROOM_ARCHITECTURE.map((item) => (
              <div
                key={item.step}
                className="rounded-[8px] border border-gunmetal bg-pure p-5 space-y-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-ice">{item.title}</h3>
                <p className="text-sm leading-relaxed text-silver">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Types Grid */}
      <section className="border-t border-gunmetal bg-pure section-space">
        <div className="container-editorial space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="display-section text-ice">Cold Room Configurations &amp; Components</h2>
            <p className="body text-silver">
              Supplied and installed as complete turnkey cold storage systems across commercial and
              industrial facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COLD_ROOM_SOLUTIONS.map((item) => (
              <div
                key={item.id}
                id={item.id}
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
        items={COLD_ROOM_FAQS}
        title="Cold Room Frequently Asked Questions"
        description="Key specification and installation considerations for walk-in chillers and freezers."
      />
    </>
  );
}
