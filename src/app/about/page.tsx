import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "About — UK Refrigeration Engineering",
  description:
    "SHA CoolEase LTD delivers commercial and industrial refrigeration engineering, chiller and freezer room installations, and monoblock systems across the UK.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PageHero
        code="About / SHA CoolEase LTD"
        title="Precision in every degree."
        description="UK-based commercial and industrial refrigeration engineering, specialising in chiller and freezer rooms, monoblock systems and disciplined plant maintenance."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial space-y-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-6">
              <p className="tech-label text-steel">ENGINEERING DISCIPLINE</p>
              <h2 className="font-display text-3xl font-medium tracking-tight text-ice sm:text-4xl">
                Built around thermodynamic stability and mechanical clarity.
              </h2>
              <p className="text-sm leading-relaxed text-silver sm:text-base">
                {siteConfig.legalName} operates across the UK commercial refrigeration sector,
                delivering chiller rooms, freezer rooms, monoblock units and industrial cooling
                installations. Every project is approached from the fundamentals of heat transfer,
                pipework cleanliness and accessible service architecture.
              </p>
              <p className="text-sm leading-relaxed text-silver/80">
                Verified accreditation numbers, company registration identifiers and complete client
                case histories are maintained directly in our pre-launch compliance checklist and
                are never fabricated on this site.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-gunmetal bg-pure">
                <Image
                  src="/assets/images/equipment/compressor-exploded.webp"
                  alt="Exploded 3D engineering assembly of SHA CoolEase LTD industrial compressor skid"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-gunmetal pt-12 md:grid-cols-3">
            {[
              {
                code: "01 // DESIGN",
                title: "Matched System Sizing",
                body: "Evaluating thermal load, ambient range and operational duty cycles before equipment selection.",
              },
              {
                code: "02 // EXECUTION",
                title: "Clean Mechanical Build",
                body: "Nitrogen-purged brazing, pressure testing, deep vacuum dehydration and instrumented commissioning.",
              },
              {
                code: "03 // STEWARDSHIP",
                title: "Lifecycle Continuity",
                body: "Structured preventive servicing to maintain heat rejection, oil quality and mechanical reliability.",
              },
            ].map((card) => (
              <div key={card.code} className="border border-gunmetal bg-pure p-6 space-y-3">
                <span className="tech-label text-steel">{card.code}</span>
                <h3 className="font-display text-xl font-medium text-ice">{card.title}</h3>
                <p className="text-sm leading-relaxed text-silver/85">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border border-gunmetal bg-pure p-8">
            <div>
              <p className="tech-label text-steel">DISCUSS YOUR FACILITY</p>
              <h3 className="mt-2 font-display text-2xl text-ice">
                Planning a new chiller room or industrial upgrade?
              </h3>
            </div>
            <MagneticButton href="/request-a-quote" variant="primary">
              Request a Quote
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
