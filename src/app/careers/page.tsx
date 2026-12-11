import { PageHero } from "@/components/layout/PageHero";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers — Refrigeration Engineers & Technicians UK",
  description:
    "Explore refrigeration engineering career enquiries with SHA CoolEase LTD across commercial and industrial cooling in the UK.",
  path: "/careers",
});

export default function CareersPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Careers / SHA CoolEase LTD"
        title="Careers at SHA CoolEase LTD."
        description="We welcome speculative applications from experienced UK commercial and industrial refrigeration engineers, cold-room installers and commissioning specialists."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="tech-label text-steel">DISCIPLINES OF INTEREST</p>
              <div className="divide-y divide-gunmetal border-y border-gunmetal">
                {[
                  {
                    role: "Commercial Refrigeration & Cold-Room Installation Engineer",
                    note: "Chiller/freezer rooms, monoblock units, clean copper brazing and commissioning.",
                  },
                  {
                    role: "Industrial Service & Fault Diagnostic Engineer",
                    note: "Preventive maintenance, compressor overhauls, electrical control fault finding.",
                  },
                ].map((item) => (
                  <div key={item.role} className="py-6 space-y-2">
                    <h2 className="font-display text-2xl font-medium text-ice">{item.role}</h2>
                    <p className="text-sm text-silver/85">{item.note}</p>
                    <p className="tech-label text-steel">SPECULATIVE ENQUIRIES · UNITED KINGDOM</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-gunmetal bg-pure p-8 space-y-6">
                <span className="tech-label text-steel">SUBMIT YOUR CV OR ENQUIRY</span>
                <h3 className="font-display text-2xl text-ice">Direct Engineering Applications</h3>
                <p className="text-sm leading-relaxed text-silver">
                  Send your engineering background, F-Gas/industry qualifications and UK region to{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-ice underline">
                    {siteConfig.contact.email}
                  </a>{" "}
                  or reach out through our contact portal.
                </p>
                <MagneticButton href="/contact" variant="primary" className="w-full">
                  Contact Recruitment
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
