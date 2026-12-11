"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/content/site-data";

export function ServicesIndexSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const service = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <section aria-label="Refrigeration engineering services" className="bg-charcoal py-16 sm:py-24">
      <div className="container-editorial">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="tech-label mb-5 text-steel">Engineering disciplines</p>
            <div role="group" aria-label="Service disciplines">
              {SERVICES.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex min-h-[84px] w-full items-center gap-4 border-t border-gunmetal py-4 text-left last:border-b focus-visible:outline-brand-cyan ${selected ? "text-ice" : "text-silver hover:text-brand-cyan"}`}
                  >
                    <span className={`w-8 shrink-0 font-mono text-xs ${selected ? "text-brand-cyan" : "text-steel"}`}>{item.number}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-medium tracking-tight sm:text-xl">{item.title}</span>
                      <span className={`mt-1 block text-sm leading-relaxed ${selected ? "text-silver" : "text-steel"}`}>{item.shortTitle}</span>
                    </span>
                    <ArrowUpRight className={`h-4 w-4 shrink-0 transition-opacity ${selected ? "text-brand-cyan opacity-100" : "opacity-0 group-hover:opacity-100"}`} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/11] overflow-hidden bg-pure sm:aspect-[16/10]">
              <Image
                key={service.image}
                src={service.image}
                alt={service.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pure via-pure/30 to-transparent" />
              {service.imageIsIllustrative && (
                <span className="absolute left-4 top-4 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                  Illustrative visual
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="tech-label mb-3 text-silver">Service {service.number}</p>
                <h2 className="display-sub mb-3 max-w-[18ch] text-ice">{service.title}</h2>
                <p className="max-w-[52ch] text-sm leading-relaxed text-silver sm:text-base">{service.summary}</p>
              </div>
            </div>

            <div className="grid gap-6 border-b border-gunmetal py-6 sm:grid-cols-2 sm:py-8">
              <div>
                <p className="tech-label mb-3 text-steel">Engineering focus</p>
                <ul className="space-y-2 text-sm leading-relaxed text-silver">
                  {service.engineeringFocus.slice(0, 3).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="flex items-end sm:justify-end">
                <Link
                  href={`/services/${service.slug}`}
                  className="group inline-flex min-h-12 items-center gap-3 border-b border-gunmetal text-sm font-medium text-ice transition-colors hover:border-brand-cyan"
                >
                  <span>View service details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
