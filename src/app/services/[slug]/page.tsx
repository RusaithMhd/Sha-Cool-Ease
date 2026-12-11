import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { SERVICES } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return buildPageMetadata({
    title: `${service.title} — UK Engineering Services`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceLd = buildServiceJsonLd(service.title, service.summary, `/services/${service.slug}`);
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <PageHero
        code={`SERVICE ${service.number} // SPECIFICATION`}
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial space-y-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              <div
                className="relative aspect-[16/10] w-full overflow-hidden border border-gunmetal bg-pure"
                style={service.imageWidth && service.imageHeight ? { aspectRatio: `${service.imageWidth} / ${service.imageHeight}` } : undefined}
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  preload
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 58vw"
                  className="object-cover"
                />
                {service.imageIsIllustrative && (
                  <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                    Illustrative visual
                  </span>
                )}
              </div>
              <p className="text-base leading-relaxed text-silver">{service.overview}</p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="border border-gunmetal bg-pure p-6 sm:p-8 space-y-4">
                <span className="tech-label text-steel">ENGINEERING FOCUS</span>
                <ul className="space-y-3">
                  {service.engineeringFocus.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-silver">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-ice" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-gunmetal bg-pure p-6 sm:p-8 space-y-4">
                <span className="tech-label text-steel">TYPICAL DELIVERABLES</span>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-silver">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-brand-ocean" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <MagneticButton
                href={`/request-a-quote?service=${encodeURIComponent(service.title)}`}
                variant="primary"
                className="w-full"
              >
                Request Quote for {service.shortTitle}
              </MagneticButton>
            </div>
          </div>

          {/* Sibling Services */}
          <div className="border-t border-gunmetal pt-10">
            <p className="tech-label text-steel mb-5">OTHER ENGINEERING DISCIPLINES</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="border border-gunmetal bg-pure p-4 transition-colors hover:border-silver"
                >
                  <span className="tech-label text-steel">{other.number}</span>
                  <p className="mt-1 font-display text-base text-ice">{other.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
