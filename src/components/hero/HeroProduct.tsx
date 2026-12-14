"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CABINET_ANNOTATIONS = [
  {
    id: "lighting",
    label: "Integrated Display Lighting",
    detail: "Full-width overhead illumination across the upper canopy",
    x: "26%",
    y: "21%",
    align: "left" as const,
  },
  {
    id: "shelving",
    label: "Commercial Shelving Configuration",
    detail: "Multi-tier adjustable display shelves for chilled retail stock",
    x: "50%",
    y: "44%",
    align: "center" as const,
  },
  {
    id: "remote-system",
    label: "Remote Refrigeration Configuration",
    detail: "Pipework connected to external condensing plant outside the sales floor",
    x: "77%",
    y: "24%",
    align: "right" as const,
  },
  {
    id: "ventilation",
    label: "Base Ventilation Design",
    detail: "Perforated lower plenum supporting controlled cabinet airflow",
    x: "66%",
    y: "91%",
    align: "right" as const,
  },
] as const;

export function HeroProduct() {
  const reduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (reduced) return;
    const isFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    if (!isFinePointer) return;

    const el = wrapperRef.current;
    const heroSection = el?.closest("section");
    if (!el || !heroSection) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId: number | null = null;

    const tick = () => {
      rafId = null;
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      el.style.setProperty("--hero-px", `${currentX.toFixed(2)}px`);
      el.style.setProperty("--hero-py", `${currentY.toFixed(2)}px`);

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 16; // +/- 8px
      targetY = ny * 10; // +/- 5px
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    };

    heroSection.addEventListener("mousemove", onMove, { passive: true });
    heroSection.addEventListener("mouseleave", onLeave, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      heroSection.removeEventListener("mousemove", onMove);
      heroSection.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <div
      ref={wrapperRef}
      className="hero-anim-product relative mx-auto w-full max-w-[960px] lg:max-w-[min(760px,82vh)] xl:max-w-[min(860px,84vh)] 2xl:max-w-[1000px]"
      style={{
        transform: "translate3d(var(--hero-px, 0px), var(--hero-py, 0px), 0)",
      }}
    >
      {/* Realistic studio contact shadow beneath the cabinet plinth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 left-[4%] right-[4%] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,35,43,0.24)_0%,rgba(20,35,43,0.08)_50%,transparent_78%)] blur-[3px]"
      />

      {/* Crisp transparent foreground remote multideck chiller */}
      <div className="relative aspect-[1559/739] w-full">
        <Image
          src="/assets/logo/hero/hero-chiller-transparent.webp"
          alt="Front-facing graphite-black commercial remote multideck refrigerated display chiller with stainless steel shelving"
          fill
          priority
          sizes="(max-width: 767px) 96vw, (max-width: 1279px) 84vw, 1040px"
          className="object-contain drop-shadow-[0_12px_24px_rgba(20,35,43,0.12)]"
        />

        {/* Subtle desktop engineering annotations */}
        <div
          aria-label="Remote chiller structural highlights"
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          {CABINET_ANNOTATIONS.map((pt) => {
            const isOpen = activeId === pt.id;
            const alignClass =
              pt.align === "right"
                ? "right-0"
                : pt.align === "left"
                ? "left-0"
                : "left-1/2 -translate-x-1/2";

            return (
              <div
                key={pt.id}
                style={{ left: pt.x, top: pt.y }}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  aria-label={`${pt.label}: ${pt.detail}`}
                  aria-expanded={isOpen}
                  onMouseEnter={() => setActiveId(pt.id)}
                  onMouseLeave={() => setActiveId((c) => (c === pt.id ? null : c))}
                  onFocus={() => setActiveId(pt.id)}
                  onBlur={() => setActiveId((c) => (c === pt.id ? null : c))}
                  onClick={() => setActiveId((c) => (c === pt.id ? null : pt.id))}
                  className="group relative flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-brand-blue"
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "scale-110 border-brand-blue bg-brand-blue"
                        : "border-[#14232B]/45 bg-pure/90 group-hover:border-brand-blue group-hover:bg-pure"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isOpen ? "bg-white" : "bg-brand-blue"
                      }`}
                    />
                  </span>
                </button>

                <div
                  className={`pointer-events-none absolute top-[calc(100%+4px)] z-30 w-56 border border-[#DCE5E8] bg-pure/95 px-3 py-2 shadow-sm backdrop-blur-sm transition-all duration-200 ${alignClass} ${
                    isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                  }`}
                >
                  <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-brand-blue">
                    {pt.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-silver">{pt.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
