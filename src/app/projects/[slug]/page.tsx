import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { FEATURED_PROJECTS } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return buildPageMetadata({
    title: `${project.title} — Engineering Brief`,
    description: project.scopeSummary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code={project.code}
        title={project.title}
        description={project.statusNote}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial space-y-12">
          <div
            className="relative aspect-[16/9] w-full overflow-hidden border border-gunmetal bg-pure"
            style={project.imageWidth && project.imageHeight ? { aspectRatio: `${project.imageWidth} / ${project.imageHeight}` } : undefined}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              preload
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 1200px"
              className="object-cover"
            />
            {project.imageIsIllustrative && (
              <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                Illustrative visual
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-8">
              <div className="border-t border-gunmetal pt-6 space-y-3">
                <h2 className="tech-label text-steel">01 // OVERVIEW</h2>
                <p className="text-base leading-relaxed text-silver">{project.overview}</p>
              </div>
              <div className="border-t border-gunmetal pt-6 space-y-3">
                <h2 className="tech-label text-steel">02 // ENGINEERING CHALLENGE</h2>
                <p className="text-base leading-relaxed text-silver">{project.challenge}</p>
              </div>
              <div className="border-t border-gunmetal pt-6 space-y-3">
                <h2 className="tech-label text-steel">03 // PROPOSED ARCHITECTURE</h2>
                <p className="text-base leading-relaxed text-silver">{project.solution}</p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="border border-gunmetal bg-pure p-6 space-y-4">
                <span className="tech-label text-steel">PROJECT SCOPE</span>
                <ul className="space-y-2.5 text-sm text-silver">
                  {project.scopeItems.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-ice" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-warning/40 bg-pure p-6 space-y-2">
                <span className="tech-label text-warning">VERIFICATION STATUS</span>
                <p className="text-xs leading-relaxed text-silver/85">{project.outcomeNote}</p>
              </div>

              <MagneticButton href="/request-a-quote" variant="primary" className="w-full">
                Discuss Similar Project
              </MagneticButton>
            </div>
          </div>

          {project.gallery.length > 0 && (
            <div className="grid grid-cols-1 gap-6 border-t border-gunmetal pt-10 md:grid-cols-2">
              {project.gallery.map((g) => (
                <figure key={g.src} className="border border-gunmetal bg-pure">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-gunmetal p-4 text-xs text-silver">
                    {g.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
