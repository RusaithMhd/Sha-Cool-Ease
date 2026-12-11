"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STAGES } from "@/content/site-data";

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeStage = PROCESS_STAGES[activeIdx] ?? PROCESS_STAGES[0];

  return (
    <section aria-labelledby="process-title" className="bg-charcoal py-20 sm:py-28">
      <div className="container-editorial">
        <div className="mb-12 grid gap-6 border-b border-gunmetal pb-8 sm:mb-16 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <p className="tech-label mb-4 text-steel">A considered sequence</p>
            <h2 id="process-title" className="display-section max-w-[14ch] text-ice">
              From first brief to reliable operation.
            </h2>
          </div>
          <p className="body max-w-[48ch] text-silver sm:col-span-5 sm:justify-self-end">
            Each stage resolves a practical engineering question before the next begins.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" role="group" aria-label="Engineering process stages">
            {PROCESS_STAGES.map((stage, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex min-h-[76px] w-full items-center gap-5 border-t border-gunmetal py-4 text-left transition-colors last:border-b focus-visible:outline-brand-cyan ${selected ? "text-ice" : "text-steel hover:text-silver"}`}
                >
                  <span className={`w-8 shrink-0 font-mono text-xs ${selected ? "text-brand-cyan" : "text-steel"}`}>
                    {stage.step}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-medium tracking-tight sm:text-xl">{stage.title}</span>
                    <span className={`mt-1 block text-sm leading-relaxed ${selected ? "text-silver" : "text-steel"}`}>
                      {stage.summary}
                    </span>
                  </span>
                  <ArrowUpRight className={`h-4 w-4 shrink-0 transition-opacity ${selected ? "opacity-100 text-brand-cyan" : "opacity-0 group-hover:opacity-100"}`} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden bg-pure">
              <Image
                key={activeStage.image}
                src={activeStage.image}
                alt={activeStage.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              {activeStage.imageIsIllustrative && (
                <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver sm:left-4 sm:top-4">
                  Illustrative visual
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-pure/90 via-pure/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <p className="tech-label mb-3 text-silver">Stage {activeStage.step} / {PROCESS_STAGES.length}</p>
                <h3 className="display-sub mb-3 text-ice">{activeStage.title}</h3>
                <p className="max-w-[56ch] text-sm leading-relaxed text-silver sm:text-base">
                  {activeStage.detail}
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-steel">
              Select a stage to see the work involved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
