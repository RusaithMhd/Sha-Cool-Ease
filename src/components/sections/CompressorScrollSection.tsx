"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { ImageSequenceCanvas } from "@/components/canvas/ImageSequenceCanvas";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    id: 1,
    code: "01",
    label: "Assembly",
    heading: "Precision from within",
    description:
      "A complete industrial refrigeration skid unites structural vibration isolation, twin-screw compression and oil separation within a compact plant footprint.",
    progressRange: [0, 0.25] as const,
    midpoint: 0.19, // ~frame 28
    hotspots: [],
  },
  {
    id: 2,
    code: "02",
    label: "Housing",
    heading: "Designed for service access",
    description:
      "Outer acoustic shrouds, bolted valve-head covers and end housings separate cleanly along engineering axes for uncompromised inspection access.",
    progressRange: [0.25, 0.55] as const,
    midpoint: 0.51, // ~frame 78
    hotspots: [
      { label: "Top Valve Head Cover", detail: "Bolted cast housing with lifting eyes" },
      { label: "Acoustic Side Shrouds", detail: "Removable louvered side enclosures" },
    ],
  },
  {
    id: 3,
    code: "03",
    label: "Internals",
    heading: "Inside the compression core",
    description:
      "Helical twin-screw rotors, tapered roller bearings, spring-loaded discharge valves and eighteen-coil copper motor windings handle continuous compression loads.",
    progressRange: [0.55, 0.85] as const,
    midpoint: 0.72, // ~frame 108 exploded view
    hotspots: [
      { label: "Helical Twin-Screw Rotors", detail: "Intermeshing 5/6-lobe compression profile" },
      { label: "Spring Valve Deck", detail: "Eight helical compression springs and brass retainers" },
      { label: "Copper Motor Stator", detail: "Direct-drive laminated core with copper windings" },
      { label: "Tapered Roller Bearings", detail: "Front and rear axial-thrust bearing races" },
    ],
  },
  {
    id: 4,
    code: "04",
    label: "Integration",
    heading: "Returning to operational unity",
    description:
      "Every sealing surface, bearing race and housing fastener reassembles to tight mechanical tolerance before entering the wider cooling loop.",
    progressRange: [0.85, 1.01] as const,
    midpoint: 0.92, // ~frame 139
    hotspots: [],
  },
] as const;

export function CompressorScrollSection() {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.18); // Default to well-lit hero frame 28 until scroll drives it

  useEffect(() => {
    if (reducedMotion) return;
    const el = trackRef.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.35,
      onUpdate: (self) => {
        setProgress(self.progress);
      },
    });

    return () => {
      st.kill();
    };
  }, [reducedMotion]);

  const activeChapterIndex = Math.max(
    0,
    CHAPTERS.findIndex(
      (c) => progress >= c.progressRange[0] && progress < c.progressRange[1]
    )
  );
  const activeChapter = CHAPTERS[activeChapterIndex] ?? CHAPTERS[0];
  const currentFrame = Math.max(1, Math.min(150, Math.round(1 + progress * 149)));

  const jumpToChapter = useCallback(
    (idx: number) => {
      const clampedIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
      const target = CHAPTERS[clampedIdx];
      setProgress(target.midpoint);

      const track = trackRef.current;
      if (track && window.innerWidth >= 1024 && !reducedMotion) {
        const rect = track.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const maxScroll = track.offsetHeight - window.innerHeight;
        if (maxScroll > 0) {
          window.scrollTo({
            top: trackTop + maxScroll * target.midpoint,
            behavior: "smooth",
          });
        }
      }
    },
    [reducedMotion]
  );

  const handleSkip = () => {
    const next = document.getElementById("services");
    if (next) {
      next.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="compressor-experience"
      aria-label="Engineering exploration — Compressor sequence"
      className="relative border-t border-gunmetal bg-pure"
    >
      <div ref={trackRef} className="relative lg:min-h-[380vh]">
        <div className="lg:sticky lg:top-0 lg:h-[100svh] lg:overflow-hidden">
          <div className="container-editorial flex h-full flex-col justify-between py-10 lg:py-10">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gunmetal pb-4">
              <div className="flex items-center gap-3">
                <span className="tech-label text-ice">
                  Chapter {activeChapter.code} — {activeChapter.label}
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="tech-label text-steel">
                  Frame {String(currentFrame).padStart(3, "0")} / 150
                </span>
                <button
                  type="button"
                  onClick={() => jumpToChapter(0)}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-steel transition-colors hover:text-brand-cyan"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Replay</span>
                </button>
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-steel transition-colors hover:text-brand-cyan"
                >
                  <span>Skip experience</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Middle Stage: Clean 12-Col Split (Left Narrative + Right Full 16:9 Sequence Canvas) */}
            <div className="my-6 grid flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-4">
                <p className="tech-label text-steel">Inside the machinery</p>
                <h2 className="display-section text-ice">{activeChapter.heading}</h2>
                <p className="body max-w-[44ch] text-silver">{activeChapter.description}</p>

                {activeChapter.hotspots.length > 0 && (
                  <div className="space-y-2.5 border-t border-gunmetal pt-4">
                    <p className="tech-label text-dim">Visible sub-assemblies</p>
                    <ul className="space-y-2">
                      {activeChapter.hotspots.map((hs) => (
                        <li key={hs.label} className="text-xs leading-snug">
                          <span className="font-medium text-ice">{hs.label}</span>
                          <span className="text-steel"> — {hs.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-gunmetal bg-pure">
                  <ImageSequenceCanvas
                    frameCount={150}
                    progress={progress}
                    className="h-full w-full"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Authoritative Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gunmetal pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous chapter"
                  disabled={activeChapterIndex === 0}
                  onClick={() => jumpToChapter(activeChapterIndex - 1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan disabled:opacity-35"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next chapter"
                  disabled={activeChapterIndex === CHAPTERS.length - 1}
                  onClick={() => jumpToChapter(activeChapterIndex + 1)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gunmetal text-silver transition-colors hover:border-brand-cyan hover:text-brand-cyan disabled:opacity-35"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Chapter Links */}
              <div role="tablist" aria-label="Compressor chapters" className="flex flex-wrap gap-6">
                {CHAPTERS.map((chap, idx) => {
                  const active = idx === activeChapterIndex;
                  return (
                    <button
                      key={chap.id}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`border-b-2 pb-1.5 text-left transition-colors ${
                        active
                          ? "border-ice text-ice"
                          : "border-transparent text-steel hover:text-silver"
                      }`}
                    >
                      <span className="font-mono text-[11px] mr-2 opacity-70">{chap.code}</span>
                      <span className="text-sm font-medium">{chap.label}</span>
                    </button>
                  );
                })}
              </div>

              <span className="tech-label text-steel hidden sm:inline">
                {activeChapter.code} / 04
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
