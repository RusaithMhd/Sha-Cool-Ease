import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FEATURED_PROJECTS } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Project Briefs — Refrigeration Engineering Portfolio",
  description:
    "Illustrative engineering project briefs demonstrating SHA CoolEase LTD skid, cold-room and plant-room refrigeration architectures.",
  path: "/projects",
});

export default function ProjectsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Portfolio / Illustrative project briefs"
        title="Project briefs."
        description="Representative engineering architecture briefs. Genuine completed UK client case studies and verified commissioning outcomes will replace placeholders prior to launch."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial space-y-10">
          <div className="border border-warning/50 bg-pure p-5 text-xs text-warning">
            <strong className="tech-label block mb-1">PLACEHOLDER NOTICE</strong>
            No fabricated client names or synthetic energy-saving statistics are published on these
            pages. Each brief demonstrates architectural scope only.
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group border border-gunmetal bg-pure transition-colors hover:border-silver"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gunmetal">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {project.imageIsIllustrative && (
                    <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                      Illustrative visual
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="tech-label text-steel">{project.code}</span>
                    <ArrowUpRight className="h-4 w-4 text-silver" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-ice">{project.title}</h2>
                  <p className="text-xs text-steel">{project.sector}</p>
                  <p className="text-sm leading-relaxed text-silver/85">{project.scopeSummary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
