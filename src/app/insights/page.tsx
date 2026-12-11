import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { INSIGHT_ARTICLES } from "@/content/site-data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Engineering Insights — Technical Notes",
  description:
    "Technical notes on refrigeration thermodynamics, superheat stability, condenser head pressure and cold-room envelope design.",
  path: "/insights",
});

export default function InsightsPage() {
  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/insights" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <PageHero
        code="Insights / Technical notes"
        title="Engineering journal."
        description="Practical thermodynamic principles covering compressor protection, heat rejection and cold-room integrity."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      />

      <section className="bg-charcoal py-16 lg:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {INSIGHT_ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group border border-gunmetal bg-pure transition-colors hover:border-silver"
              >
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-gunmetal"
                  style={article.imageWidth && article.imageHeight ? { aspectRatio: `${article.imageWidth} / ${article.imageHeight}` } : undefined}
                >
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {article.imageIsIllustrative && (
                    <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                      Illustrative visual
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="tech-label text-steel">
                      {article.code} · {article.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-silver" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-ice">{article.title}</h2>
                  <p className="text-sm leading-relaxed text-silver/85">{article.summary}</p>
                  <p className="tech-label pt-2 text-steel">{article.readTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
