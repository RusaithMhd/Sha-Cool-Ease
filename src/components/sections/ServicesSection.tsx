"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES } from "@/content/site-data";
import { RevealText } from "@/components/animations/RevealText";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="engineering-disciplines-title"
      className="border-t border-gunmetal bg-charcoal section-space"
    >
      <div className="container-editorial">
        <div className="mb-10 grid grid-cols-1 gap-6 border-b border-gunmetal/60 pb-8 sm:grid-cols-12 sm:items-end sm:gap-6 lg:mb-12 lg:gap-12 lg:pb-10">
          <RevealText className="sm:col-span-7">
            <p className="tech-label text-steel">02 / Engineering disciplines</p>
            <h2
              id="engineering-disciplines-title"
              className="display-section mt-4 max-w-[18ch] text-ice"
            >
              Engineered for
              <br />
              Every Environment.
            </h2>
          </RevealText>
          <p className="body max-w-[48ch] text-silver sm:col-span-5 sm:col-start-8 sm:justify-self-end lg:col-span-4 lg:col-start-9">
            From commercial walk-in chambers to high-capacity industrial compressor skids, every
            discipline follows the same mechanical standard.
          </p>
        </div>

        <div className="hidden gap-[clamp(24px,4vw,56px)] lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
          <nav aria-label="Engineering disciplines" className="min-w-0 border-y border-gunmetal/60">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  data-cursor="View"
                  className={`group relative grid min-h-[132px] grid-cols-[40px_minmax(0,1fr)_24px] items-center gap-x-4 border-b border-gunmetal/50 px-2 py-5 last:border-b-0 focus-visible:outline-brand-cyan sm:min-h-[140px] sm:py-6 ${
                    isActive ? "text-ice" : "text-silver"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-5 left-0 w-px transition-colors ${
                      isActive ? "bg-brand-ocean" : "bg-transparent group-hover:bg-gunmetal"
                    }`}
                  />
                  <span className={`tech-label self-start pt-1 ${isActive ? "text-brand-cyan" : "text-steel"}`}>
                    {service.number}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[clamp(1.15rem,1.55vw,1.55rem)] font-medium leading-tight tracking-tight transition-colors ${
                        isActive ? "text-ice" : "text-silver group-hover:text-brand-cyan"
                      }`}
                    >
                      {service.title}
                    </span>
                    <span
                      className={`mt-2 block max-w-[54ch] text-sm leading-6 transition-colors ${
                        isActive ? "text-silver" : "text-steel group-hover:text-silver"
                      }`}
                    >
                      {service.summary}
                    </span>
                  </span>
                  <ArrowUpRight
                    className={`h-5 w-5 justify-self-end transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-brand-cyan opacity-100"
                        : "-translate-x-1 text-steel opacity-70 group-hover:translate-x-0 group-hover:text-brand-cyan group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>

          <div className="min-w-0">
            <div className="sticky top-28">
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border border-gunmetal/60 bg-pure">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1440px) 650px, (min-width: 1024px) 48vw, 100vw"
                      className="object-contain p-[clamp(24px,4vw,64px)]"
                    />
                  </motion.div>
                </AnimatePresence>
                {activeService.imageIsIllustrative && (
                  <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                    Illustrative visual
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-end justify-between gap-6 border-b border-gunmetal/60 pb-4">
                <div className="min-w-0">
                  <p className="tech-label text-steel">
                    Discipline {activeService.number} / {String(SERVICES.length).padStart(2, "0")}
                  </p>
                  <p className="mt-2 text-xl font-medium tracking-tight text-ice sm:text-2xl">
                    {activeService.title}
                  </p>
                </div>
                <Link
                  href={`/services/${activeService.slug}`}
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm text-silver transition-colors hover:text-brand-cyan focus-visible:outline-brand-cyan"
                >
                  View details <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 py-5">
                {activeService.engineeringFocus.slice(0, 2).map((point) => (
                  <p key={point} className="flex items-start gap-3 text-sm leading-6 text-silver">
                    <span className="mt-[0.65rem] h-1 w-1 shrink-0 bg-brand-ocean" aria-hidden="true" />
                    <span>{point}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gunmetal/50 border-y border-gunmetal/60 lg:hidden">
          {SERVICES.map((service, idx) => {
            const isOpen = mobileOpenIndex === idx;
            return (
              <div key={service.slug} className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                  className="grid min-h-11 w-full grid-cols-[36px_minmax(0,1fr)_24px] items-center gap-x-3 text-left focus-visible:outline-brand-cyan"
                >
                  <span className={`tech-label ${isOpen ? "text-brand-cyan" : "text-steel"}`}>
                    {service.number}
                  </span>
                  <span className={`text-lg font-medium tracking-tight ${isOpen ? "text-ice" : "text-silver"}`}>
                    {service.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 justify-self-end text-silver transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={service.slug}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-4 pt-5 sm:grid-cols-[1.1fr_0.9fr] sm:items-center sm:gap-6">
                        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border border-gunmetal/60 bg-pure sm:aspect-[4/3]">
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            fill
                            loading="lazy"
                            sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 100vw"
                            className="object-contain p-6 sm:p-8"
                          />
                          {service.imageIsIllustrative && (
                            <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                              Illustrative visual
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="max-w-[56ch] text-sm leading-6 text-silver sm:text-base">
                            {service.summary}
                          </p>
                          <Link
                            href={`/services/${service.slug}`}
                            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-ice transition-colors hover:text-brand-cyan focus-visible:outline-brand-cyan"
                          >
                            View {service.shortTitle} details
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
