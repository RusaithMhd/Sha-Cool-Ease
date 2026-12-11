"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Box, Image as ImageIcon, Plus } from "lucide-react";
import { EQUIPMENT_SHOWCASE } from "@/content/site-data";
import { RevealText } from "@/components/animations/RevealText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CompressorWebGLViewer = dynamic(
  () => import("@/components/three/CompressorWebGLViewer").then((mod) => mod.CompressorWebGLViewer),
  { ssr: false }
);

export function EquipmentShowcaseSection() {
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedId, setSelectedId] = useState(EQUIPMENT_SHOWCASE[0].id);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    EQUIPMENT_SHOWCASE[0].hotspots[0]?.id ?? null
  );
  const [show3D, setShow3D] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [expandedNotes, setExpandedNotes] = useState(false);

  const equipment = EQUIPMENT_SHOWCASE.find((e) => e.id === selectedId) ?? EQUIPMENT_SHOWCASE[0];
  const activeHotspot =
    equipment.hotspots.find((h) => h.id === activeHotspotId) ?? equipment.hotspots[0];

  const handleSelectEquipment = (id: string) => {
    setSelectedId(id);
    setShow3D(false);
    setExpandedNotes(false);
    const next = EQUIPMENT_SHOWCASE.find((e) => e.id === id);
    setActiveHotspotId(next?.hotspots[0]?.id ?? null);
  };

  return (
    <section
      aria-label="Equipment Showcase"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial">
        <div className="mb-12 grid gap-6 border-b border-gunmetal/50 pb-10 md:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] md:items-end lg:mb-14 lg:pb-12">
          <RevealText>
            <p className="tech-label text-steel">03 / HARDWARE ARCHITECTURE</p>
            <h2 className="display-section mt-4 text-ice">
              System
              <br />
              Components.
            </h2>
          </RevealText>
          <p className="body max-w-[38rem] text-silver/80 leading-[1.7] md:justify-self-end">
            Inspect the core refrigeration hardware assemblies. Select any component category or
            technical hotspot to review its mechanical role.
          </p>
        </div>

        {/* Category Tabs — Refined */}
        <div
          role="tablist"
          aria-label="Equipment categories"
          className="mb-8 grid grid-cols-2 gap-x-3 gap-y-0 border-b border-gunmetal/50 sm:grid-cols-3 xl:mb-10 xl:grid-cols-6"
        >
          {EQUIPMENT_SHOWCASE.map((item) => {
            const selected = item.id === equipment.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={selected}
                aria-controls="equipment-panel"
                tabIndex={selected ? 0 : -1}
                ref={(node) => { tabRefs.current[EQUIPMENT_SHOWCASE.indexOf(item)] = node; }}
                type="button"
                onClick={() => handleSelectEquipment(item.id)}
                onKeyDown={(event) => {
                  const current = EQUIPMENT_SHOWCASE.findIndex((entry) => entry.id === item.id);
                  const last = EQUIPMENT_SHOWCASE.length - 1;
                  const next = event.key === "ArrowRight" || event.key === "ArrowDown"
                    ? (current + 1) % EQUIPMENT_SHOWCASE.length
                    : event.key === "ArrowLeft" || event.key === "ArrowUp"
                      ? (current - 1 + EQUIPMENT_SHOWCASE.length) % EQUIPMENT_SHOWCASE.length
                      : event.key === "Home" ? 0 : event.key === "End" ? last : -1;
                  if (next >= 0) {
                    event.preventDefault();
                    const target = EQUIPMENT_SHOWCASE[next];
                    handleSelectEquipment(target.id);
                    tabRefs.current[next]?.focus();
                  }
                }}
                className={`relative min-h-[4.25rem] border-b px-2 py-4 text-left tech-label transition-colors sm:px-3 ${
                  selected
                    ? "border-brand-ocean text-ice"
                    : "border-gunmetal/50 text-silver hover:border-steel hover:text-brand-cyan"
                }`}
              >
                <span className={`mb-1 block text-[0.625rem] tracking-[0.16em] ${selected ? "text-brand-cyan" : "text-steel"}`}>{item.code}</span>
                <span className="block leading-tight">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage + Technical Inspector */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.8fr)_minmax(18rem,1fr)] lg:gap-8">
          <div className="min-w-0">
            <div
              id="equipment-panel"
              role="tabpanel"
              aria-label={`${equipment.title} equipment details`}
              onMouseMove={(e) => {
                if (show3D || reducedMotion) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                setTilt({ x: nx * 10, y: ny * 6 });
              }}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="relative aspect-[16/11] w-full overflow-hidden border border-gunmetal/50 bg-charcoal sm:aspect-[16/10] lg:aspect-[4/3]"
            >
              {show3D && equipment.hasInteractive3D ? (
                <CompressorWebGLViewer
                  explosion={0.3}
                  autoRotate={true}
                  interactiveOrbit={true}
                  className="h-full w-full"
                />
              ) : (
                <div
                  className={`relative h-full w-full p-5 sm:p-8 ${reducedMotion ? "" : "transition-transform duration-300 ease-out"}`}
                  style={{
                    transform: reducedMotion ? undefined : `translate3d(${-tilt.x}px, ${-tilt.y}px, 0) scale(1.02)`,
                  }}
                >
                  <Image
                    src={equipment.image}
                    alt={equipment.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 64vw"
                    className="object-contain"
                  />
                  {equipment.imageIsIllustrative && (
                    <span className="absolute left-2 top-2 z-20 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver sm:left-3 sm:top-3">
                      Illustrative visual
                    </span>
                  )}
                </div>
              )}

              {/* Subtle Hover Spotlight */}
              {!show3D && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(400px circle at ${50 + tilt.x * 2.5}% ${
                      50 + tilt.y * 2.5
                    }%, rgba(255,255,255,0.04), transparent 60%)`,
                  }}
                />
              )}

              {/* Accessible Interactive Hotspots */}
              {!show3D &&
                equipment.hotspots.map((hs) => {
                  const active = activeHotspot?.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      aria-label={`Inspect ${hs.label}`}
                      aria-pressed={active}
                      onClick={() => setActiveHotspotId(hs.id)}
                      style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                      className={`group absolute z-10 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all duration-200 ${
                        active
                          ? "scale-110 border-ice bg-ice text-pure"
                          : "border-silver/50 bg-pure/85 text-ice hover:scale-110 hover:border-brand-cyan"
                      }`}
                    >
                      <Plus
                        className={`h-4 w-4 transition-transform ${active ? "rotate-45" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}

              {/* 3D / Studio Toggle for Industrial Compressors */}
              {equipment.hasInteractive3D && (
                <button
                  type="button"
                  onClick={() => setShow3D((prev) => !prev)}
                  className="absolute right-3 top-3 z-20 inline-flex min-h-11 items-center gap-2 border border-gunmetal/50 bg-pure/90 px-3 py-2 tech-label text-ice transition-colors hover:border-brand-cyan hover:bg-carbon sm:right-4 sm:top-4 sm:px-4"
                >
                  {show3D ? (
                    <>
                      <ImageIcon className="h-4 w-4" aria-hidden="true" />
                      <span>Studio Frame + Hotspots</span>
                    </>
                  ) : (
                    <>
                      <Box className="h-4 w-4" aria-hidden="true" />
                      <span>Rotate 3D Model</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Component Specification Panel — Refined */}
          <div className="flex min-w-0 flex-col border border-gunmetal/50 bg-carbon p-5 sm:p-7 lg:p-8">
            <div className="space-y-7">
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">
                  {equipment.code} · {equipment.category}
                </span>
                <h3 className="mt-3 display-sub font-medium tracking-tight text-ice">
                  {equipment.title}
                </h3>
                <p className="mt-4 body text-silver/85 leading-[1.7]">{equipment.summary}</p>
              </div>

              <div className="border-t border-gunmetal/50 pt-6">
                <button
                  type="button"
                  aria-expanded={expandedNotes}
                  onClick={() => setExpandedNotes((prev) => !prev)}
                  className="tech-label flex min-h-11 w-full items-center justify-between text-left text-silver hover:text-brand-cyan"
                >
                  <span>Technical Architecture Notes</span>
                  <span className="text-ice">{expandedNotes ? "−" : "+"}</span>
                </button>
                {expandedNotes && (
                  <p className="mt-4 body text-silver/80 leading-[1.7]">
                    {equipment.engineeringNotes}
                  </p>
                )}
              </div>

              {activeHotspot && (
                <div className="space-y-3 border border-gunmetal/50 bg-graphite p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="tech-label text-brand-cyan tracking-[0.08em]">{activeHotspot.code}</span>
                    <span className="tech-label text-steel">ACTIVE HOTSPOT</span>
                  </div>
                  <p className="display-sub font-medium text-ice">{activeHotspot.label}</p>
                  <p className="body text-silver/80 leading-[1.7]">{activeHotspot.detail}</p>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-gunmetal/50 pt-6">
              {equipment.hotspots.map((hs) => (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => {
                    setShow3D(false);
                    setActiveHotspotId(hs.id);
                  }}
                  className={`min-h-11 border px-3 py-2 text-left tech-label transition-colors ${
                    activeHotspot?.id === hs.id && !show3D
                      ? "border-silver bg-graphite text-ice"
                      : "border-gunmetal/50 text-steel hover:border-steel hover:text-silver"
                  }`}
                >
                  {hs.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
