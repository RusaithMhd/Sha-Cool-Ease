"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ENGINEERING_POINTS = [
  {
    id: "compression-core",
    label: "Compression Core",
    detail: "Twin-screw compressor housing",
    desktop: { left: "61.5%", top: "46%" },
    mobile: { left: "49%", top: "48%" },
    align: "center" as const,
  },
  {
    id: "drive-motor",
    label: "Drive Motor",
    detail: "Electric motor assembly",
    desktop: { left: "83%", top: "49%" },
    mobile: { left: "70%", top: "49%" },
    align: "right" as const,
  },
  {
    id: "refrigerant-circuit",
    label: "Refrigeration Circuit",
    detail: "Visible copper and steel pipework",
    desktop: { left: "80.5%", top: "30%" },
    mobile: { left: "31%", top: "34%" },
    align: "right" as const,
  },
] as const;

export function HeroSection() {
  const reduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [activePoint, setActivePoint] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduced) return;
    const el = sectionRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setPointer({ x: nx, y: ny });
    };
    el.addEventListener("mousemove", onMove, { passive: true });
    return () => el.removeEventListener("mousemove", onMove);
  }, [reduced]);

  const renderEngineeringPoints = (mobile = false) => (
    <div aria-label="Visible compressor components" className="pointer-events-none absolute inset-0">
      {ENGINEERING_POINTS.map((point) => {
        const isOpen = activePoint === point.id;
        const position = mobile ? point.mobile : point.desktop;
        const tooltipId = `hero-point-${point.id}${mobile ? "-mobile" : ""}`;
        const tooltipPos =
          !mobile && point.align === "right"
            ? "right-0 translate-x-0"
            : "left-1/2 -translate-x-1/2";

        return (
          <button
            key={point.id}
            type="button"
            aria-label={`${point.label}: ${point.detail}`}
            aria-describedby={tooltipId}
            aria-expanded={isOpen}
            aria-controls={tooltipId}
            onFocus={() => setActivePoint(point.id)}
            onBlur={() => {
              setActivePoint((current) => (current === point.id ? null : current));
            }}
            onClick={() => setActivePoint((current) => (current === point.id ? null : point.id))}
            onKeyDown={(event) => {
              if (event.key === "Escape") setActivePoint(null);
            }}
            style={{ left: position.left, top: position.top }}
            className="group pointer-events-auto absolute z-20 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
          >
            <span className="relative grid h-5 w-5 place-items-center rounded-full border border-brand-cyan/45 bg-pure/70 transition-colors duration-200 group-hover:border-brand-cyan group-focus-visible:border-brand-cyan">
              <span className="hero-hotspot-pulse absolute inset-0 rounded-full border border-brand-cyan/50" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-brand-cyan transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125" />
            </span>
            <span
              id={tooltipId}
              className={`pointer-events-none absolute top-[calc(100%-2px)] z-30 w-[min(12.5rem,calc(100vw-2.5rem))] border border-gunmetal bg-pure/95 px-3 py-2 text-left backdrop-blur-sm transition-[opacity,transform] duration-200 ${tooltipPos} ${
                isOpen
                  ? "translate-y-1 opacity-100"
                  : "translate-y-0 opacity-0 group-hover:translate-y-1 group-hover:opacity-100"
              }`}
            >
              <span className="block font-mono text-[10px] font-medium uppercase leading-tight tracking-[0.12em] text-ice">
                {point.label}
              </span>
              <span className="mt-1 block text-[11px] leading-snug text-silver/90">
                {point.detail}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="SHA CoolEase LTD refrigeration engineering"
      className="hero-engineering relative isolate flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-pure pt-24 pb-6 sm:pt-28 sm:pb-7 lg:min-h-[max(100svh,760px)] lg:pt-28 lg:pb-8"
    >
      {/* Subtle studio atmosphere spanning the full hero behind the blended equipment */}
      <div
        aria-hidden="true"
        className="hero-atmospheric-bg pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-tech-grid pointer-events-none absolute inset-0"
      />

      {/* Main balanced 42:58 editorial + equipment composition */}
      <div className="container-editorial relative z-10 my-auto w-full py-6 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-8 xl:gap-12">
          {/* Left editorial column (42%) */}
          <div className="max-w-[540px]">
            <p className="hero-copy-arrive tech-label mb-5 inline-flex items-center gap-2.5 text-brand-cyan">
              <span aria-hidden="true" className="h-px w-6 bg-brand-cyan/70" />
              <span>UK / Precision Refrigeration</span>
            </p>

            <h1 className="hero-title-reveal display-hero text-ice">
              Engineering
              <br />
              below zero.
            </h1>

            {/* Mobile compressor stage */}
            <div className="hero-image-arrive relative mx-auto mt-6 aspect-[10/9] w-full max-w-[520px] lg:hidden">
              <div
                className="relative h-full w-full"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 68% 64% at 50% 50%, black 42%, transparent 98%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 68% 64% at 50% 50%, black 42%, transparent 98%)",
                }}
              >
                <Image
                  src="/assets/images/hero/hero-refrigeration-compressor-mobile.webp"
                  alt="Twin-screw refrigeration compressor package with electric motor, separator vessel and connected pipework"
                  fill
                  preload
                  sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 1px"
                  className="object-contain object-center"
                />
              </div>
              {renderEngineeringPoints(true)}
            </div>

            <p className="hero-copy-arrive hero-copy-arrive--body body-lg mt-6 max-w-[42ch] text-silver/90 sm:mt-7">
              Precision-built refrigeration systems for demanding commercial and industrial
              environments. Engineered for reliability, thermal stability and operational
              efficiency.
            </p>

            <div className="hero-copy-arrive hero-copy-arrive--actions mt-7 flex flex-col items-start gap-4 sm:mt-9 sm:flex-row sm:items-center sm:gap-6">
              <MagneticButton
                href="#compressor-experience"
                variant="primary"
                className="min-w-[200px] focus-visible:outline-offset-4"
              >
                Explore our systems
              </MagneticButton>
              <Link
                href="/contact"
                className="group inline-flex min-h-11 items-center gap-2 border-b border-border-strong pb-1 text-[14px] font-medium text-silver/85 transition-colors duration-200 hover:border-brand-cyan hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan"
              >
                <span>Discuss your project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right equipment stage (58%) — crops left empty padding while keeping original asset & locked hotspots */}
          <div
            aria-label="Compressor equipment visual"
            className="relative hidden w-full lg:block"
            style={{
              transform: reduced
                ? "none"
                : `translate3d(${pointer.x * -8}px, ${pointer.y * -5}px, 0)`,
              transition: reduced ? "none" : "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Feathered image layer (all 4 edges fade seamlessly to transparent before box boundary) */}
            <div
              className="hero-image-arrive relative mx-auto aspect-[16/11] w-full max-w-[820px] overflow-hidden"
              style={{
                maskImage:
                  "radial-gradient(ellipse 72% 68% at 52% 50%, black 48%, transparent 96%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 72% 68% at 52% 50%, black 48%, transparent 96%)",
              }}
            >
              <div
                className="absolute aspect-video"
                style={{
                  width: "164%",
                  right: "-1%",
                  top: "50%",
                  transform: "translateY(-52%)",
                }}
              >
                <Image
                  src="/assets/images/hero/hero-refrigeration-compressor.webp"
                  alt="Twin-screw refrigeration compressor package with electric motor, separator vessel and connected pipework"
                  fill
                  preload
                  sizes="(min-width: 1440px) 1300px, (min-width: 1024px) 92vw, 1px"
                  className="object-contain object-center"
                />
              </div>
            </div>
            {/* Unblended hotspot overlay aligned identically to the inner 16:9 image frame */}
            <div className="pointer-events-none absolute inset-0 mx-auto aspect-[16/11] w-full max-w-[820px]">
              <div
                className="absolute aspect-video"
                style={{
                  width: "164%",
                  right: "-1%",
                  top: "50%",
                  transform: "translateY(-52%)",
                }}
              >
                {renderEngineeringPoints(false)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Independent bottom technical information strip aligned to container-editorial */}
      <div className="container-editorial relative z-10 mt-6 w-full sm:mt-8">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-gunmetal/80 pt-4 sm:flex-row sm:items-center">
          <a
            href="#compressor-experience"
            className="group inline-flex min-h-9 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-steel transition-colors hover:text-brand-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
          >
            <span>Scroll to inspect the assembly</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-1"
              aria-hidden="true"
            />
          </a>
          <span className="tech-label text-steel">
            Commercial / Industrial / Cold Rooms
          </span>
        </div>
      </div>
    </section>
  );
}
