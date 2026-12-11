import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export function LegalPageTemplate({
  code,
  title,
  description,
  path,
  sections,
}: {
  code: string;
  title: string;
  description: string;
  path: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        code={code}
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="border border-warning/50 bg-pure p-5 text-xs leading-relaxed text-warning">
            <strong className="tech-label block mb-1">
              DRAFT COMPLIANCE TEMPLATE · REQUIRES LEGAL REVIEW
            </strong>
            This document is provided as a structured UK GDPR / UK commercial draft for{" "}
            {siteConfig.legalName} ({siteConfig.domain}
            {path}) and must be reviewed and approved by legal counsel prior to public commercial
            launch.
          </div>

          <div className="space-y-10">
            {sections.map((sec) => (
              <article key={sec.heading} className="border-t border-gunmetal pt-6 space-y-3">
                <h2 className="font-display text-2xl font-medium text-ice">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-silver/90">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
