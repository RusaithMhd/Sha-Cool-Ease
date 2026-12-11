import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { INSIGHT_ARTICLES } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return INSIGHT_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
    { name: article.title, path: `/insights/${article.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code={`${article.code} // ${article.category.toUpperCase()}`}
        title={article.title}
        description={article.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
      />

      <article className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-12 space-y-10">
          <div
            className="relative aspect-[16/9] w-full overflow-hidden border border-gunmetal bg-pure"
            style={article.imageWidth && article.imageHeight ? { aspectRatio: `${article.imageWidth} / ${article.imageHeight}` } : undefined}
          >
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              preload
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
            {article.imageIsIllustrative && (
              <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                Illustrative visual
              </span>
            )}
          </div>

          <div className="space-y-8">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="border-t border-gunmetal pt-6 space-y-3">
                <h2 className="font-display text-2xl font-medium text-ice">{sec.heading}</h2>
                <p className="text-base leading-relaxed text-silver">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="border-t border-gunmetal pt-8 flex flex-wrap items-center justify-between gap-4">
            <MagneticButton href="/insights" variant="secondary">
              Back to Insights
            </MagneticButton>
            <MagneticButton href="/request-a-quote" variant="primary">
              Speak With Our Engineers
            </MagneticButton>
          </div>
        </div>
      </article>
    </>
  );
}
