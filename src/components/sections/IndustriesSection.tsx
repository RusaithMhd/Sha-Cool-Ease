"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INDUSTRIES, SERVICES } from "@/content/site-data";

interface IndustriesSectionProps {
  showIntroduction?: boolean;
}

export function IndustriesSection({ showIntroduction = true }: IndustriesSectionProps) {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const current = INDUSTRIES.find((item) => item.id === selectedId) ?? INDUSTRIES[0];
  const relatedServices = current.relatedServices
    .map((slug) => SERVICES.find((service) => service.slug === slug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  return (
    <section aria-label="Industries served" className="bg-charcoal py-20 sm:py-28">
      <div className="container-editorial">
        {!showIntroduction && <h2 className="sr-only">Sector applications</h2>}
        {showIntroduction && (
          <div className="mb-12 grid gap-6 border-b border-gunmetal pb-8 sm:mb-16 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-7">
              <p className="tech-label mb-4 text-steel">Refrigeration in context</p>
              <h2 className="display-section max-w-[13ch] text-ice">Designed around the demands of each sector.</h2>
            </div>
            <p className="body max-w-[48ch] text-silver sm:col-span-5 sm:justify-self-end">
              Review the operating conditions and system considerations that shape each application.
            </p>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden bg-pure sm:aspect-[16/9]">
              <Image
                key={current.image}
                src={current.image}
                alt={current.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pure/90 via-pure/10 to-transparent" />
              {current.imageIsIllustrative && (
                <span className="absolute left-4 top-4 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                  Illustrative visual
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-8">
                <div>
                  <p className="tech-label mb-3 text-silver">{current.code} / Sector profile</p>
                  <h3 className="display-sub text-ice">{current.name}</h3>
                </div>
                <span className="hidden font-mono text-xs tabular-nums text-silver sm:block">{String(INDUSTRIES.findIndex((item) => item.id === current.id) + 1).padStart(2, "0")} / {String(INDUSTRIES.length).padStart(2, "0")}</span>
              </div>
            </div>

            <p className="body mt-6 max-w-[62ch] text-silver">{current.summary}</p>
            <div className="mt-8 grid gap-8 border-t border-gunmetal pt-6 sm:grid-cols-2">
              <div>
                <p className="tech-label mb-4 text-steel">Operating considerations</p>
                <ul className="space-y-3 text-sm leading-relaxed text-silver">
                  {current.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}
                </ul>
              </div>
              <div>
                <p className="tech-label mb-4 text-steel">Related services</p>
                <ul>
                  {relatedServices.map((service) => (
                    <li key={service.slug} className="border-t border-gunmetal last:border-b">
                      <Link href={`/services/${service.slug}`} className="group flex min-h-12 items-center justify-between gap-3 text-sm text-silver transition-colors hover:text-brand-cyan">
                        <span>{service.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link href={`/request-a-quote?industry=${encodeURIComponent(current.name)}`} className="group mt-8 inline-flex min-h-12 items-center gap-3 bg-ice px-5 text-sm font-medium text-pure transition-colors hover:bg-white">
              <span>Discuss this application</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="order-2 lg:order-1 lg:col-span-4">
            <p className="tech-label mb-4 text-steel">Sector applications</p>
            <div role="group" aria-label="Industry sectors">
              {INDUSTRIES.map((sector, idx) => {
                const selected = sector.id === current.id;
                return (
                  <button
                    key={sector.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedId(sector.id)}
                    className={`group flex min-h-[60px] w-full items-center gap-4 border-t border-gunmetal py-3 text-left last:border-b focus-visible:outline-brand-cyan ${selected ? "text-ice" : "text-steel hover:text-silver"}`}
                  >
                    <span className={`w-7 font-mono text-xs ${selected ? "text-brand-cyan" : "text-steel"}`}>{String(idx + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1 text-base font-medium">{sector.name}</span>
                    <ArrowRight className={`h-4 w-4 transition-all ${selected ? "translate-x-0 text-brand-cyan opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
