"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/content/site-data";
import { RevealText } from "@/components/animations/RevealText";

export function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, scrollLeft: 0 });

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollPct(max > 0 ? (el.scrollLeft / max) * 100 : 0);
  };

  const nudge = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 520, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Featured Engineering Briefs"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial">
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-gunmetal/50 pb-12 lg:flex-row lg:items-end">
          <RevealText>
            <p className="tech-label text-steel">07 / ILLUSTRATIVE PROJECT BRIEFS</p>
            <h2 className="display-section mt-4 text-ice">
              Architectural
              <br />
              Installations.
            </h2>
          </RevealText>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="body max-w-md text-steel leading-[1.7] lg:text-right">
              Development placeholders illustrating system scope and engineering approach. Verified
              UK client project photography and outcomes will replace these templates prior to
              commercial launch.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => nudge(-1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-gunmetal/50 text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => nudge(1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-gunmetal/50 text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Drag / Scroll Track */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={(e) => {
            const el = trackRef.current;
            if (!el) return;
            setDragging(true);
            dragStart.current = { x: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
          }}
          onMouseMove={(e) => {
            if (!dragging || !trackRef.current) return;
            e.preventDefault();
            const x = e.pageX - trackRef.current.offsetLeft;
            const walk = (x - dragStart.current.x) * 1.2;
            trackRef.current.scrollLeft = dragStart.current.scrollLeft - walk;
          }}
          onMouseUp={() => setDragging(false)}
          onMouseLeave={() => setDragging(false)}
          data-cursor="Drag"
          className="flex gap-8 overflow-x-auto pb-8 select-none snap-x snap-mandatory cursor-grab active:cursor-grabbing"
        >
          {FEATURED_PROJECTS.map((project, idx) => (
            <article
              key={project.slug}
              className="group min-w-[84vw] snap-start border border-gunmetal/50 bg-charcoal sm:min-w-[440px] lg:min-w-[520px]"
            >
              <Link href={`/projects/${project.slug}`} className="block" data-cursor="View">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-gunmetal/50 bg-pure">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 86vw, 720px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    draggable={false}
                  />
                  {project.imageIsIllustrative && (
                    <span className="absolute top-4 right-4 z-10 border border-gunmetal/50 bg-pure/90 px-2 py-1 tech-label text-silver">
                      Illustrative visual
                    </span>
                  )}
                  <div className="absolute top-4 left-4 border border-gunmetal/50 bg-pure/90 px-3 py-1.5">
                    <span className="tech-label text-silver tracking-[0.08em]">{project.code}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="tech-label text-steel tracking-[0.08em]">
                      0{idx + 1} · {project.sector}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-silver transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-cyan"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="display-sub font-medium tracking-tight text-ice">
                    {project.title}
                  </h3>
                  <p className="body text-silver/85 leading-[1.7]">{project.scopeSummary}</p>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Scroll Progress Indicator — Refined */}
        <div className="mt-6 flex items-center justify-between gap-6">
          <div className="h-[1px] flex-1 bg-gunmetal/50">
            <div
              className="h-full bg-ice transition-all duration-200"
              style={{ width: `${Math.max(15, scrollPct)}%` }}
            />
          </div>
          <Link
            href="/projects"
            className="tech-label text-silver tracking-[0.08em] transition-colors hover:text-brand-cyan"
          >
            View All Project Briefs →
          </Link>
        </div>
      </div>
    </section>
  );
}
