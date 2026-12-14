import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { INDUSTRIES } from "@/content/site-data";

export function IndustriesSection({
  showIntroduction = true,
}: {
  showIntroduction?: boolean;
}) {
  return (
    <section
      aria-label="Industries served"
      className="border-t border-gunmetal bg-charcoal section-space"
    >
      <div className="container-editorial space-y-10">
        {showIntroduction && (
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
                Sectors &amp; Applications
              </p>
              <h2 className="display-section text-ice">Refrigeration Across Industries</h2>
              <p className="body max-w-2xl text-silver">
                Practical temperature-controlled solutions across retail, hospitality, food
                production, cold storage, logistics, manufacturing and healthcare.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-pure"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon">
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-ice">{industry.name}</h3>
                  <p className="text-sm leading-relaxed text-silver">{industry.summary}</p>
                </div>
                <Link
                  href="/industries"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-navy"
                >
                  <span>View requirements</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
