"use client";

import { useEffect, useState } from "react";
import { CYCLE_STAGES } from "@/content/site-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CycleStageNavigation } from "@/components/cycle/CycleStageNavigation";
import { CycleStageDetails } from "@/components/cycle/CycleStageDetails";
import { RefrigerantFlow } from "@/components/cycle/RefrigerantFlow";
import { CyclePlaybackControls } from "@/components/cycle/CyclePlaybackControls";

export interface StageDefinition {
  id: string;
  label: string;
  title: string;
  description: string;
  inlet: string;
  outlet: string;
  equipment: "compressor" | "condenser" | "expansion" | "evaporator";
}

const STAGE_DEFS: Record<string, StageDefinition> = {
  compressor: {
    id: "compressor",
    label: "01 / Compression",
    title: "Pressure raises the refrigerant temperature.",
    description: "The compressor draws low-pressure vapour from the evaporator and raises its pressure and temperature so heat can be rejected outside the cooled space.",
    inlet: "Low-pressure vapour",
    outlet: "High-pressure hot gas",
    equipment: "compressor",
  },
  condenser: {
    id: "condenser",
    label: "02 / Heat rejection",
    title: "Heat leaves the system.",
    description: "The condenser transfers heat to ambient air or cooling water as the refrigerant changes from hot vapour into high-pressure liquid.",
    inlet: "High-pressure hot gas",
    outlet: "High-pressure liquid",
    equipment: "condenser",
  },
  expansion: {
    id: "expansion",
    label: "03 / Expansion",
    title: "A controlled restriction lowers pressure.",
    description: "The expansion valve meters liquid refrigerant into the evaporator circuit, reducing its pressure and saturation temperature.",
    inlet: "High-pressure liquid",
    outlet: "Low-pressure liquid and vapour mixture",
    equipment: "expansion",
  },
  evaporator: {
    id: "evaporator",
    label: "04 / Heat absorption",
    title: "The refrigerant absorbs heat.",
    description: "In the evaporator, refrigerant boils as it absorbs heat from the room air or process fluid, then returns as low-pressure vapour.",
    inlet: "Low-pressure liquid and vapour mixture",
    outlet: "Low-pressure vapour",
    equipment: "evaporator",
  },
};

const STAGE_IDS = ["compressor", "condenser", "expansion", "evaporator"] as const;

export function RefrigerationCycleSection() {
  const [activeStageId, setActiveStageId] = useState<string>(STAGE_IDS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const activeStage = STAGE_DEFS[activeStageId] ?? STAGE_DEFS.compressor;

  useEffect(() => {
    if (!isPlaying || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveStageId((current) => {
        const index = STAGE_IDS.indexOf(current as (typeof STAGE_IDS)[number]);
        return STAGE_IDS[(index + 1) % STAGE_IDS.length];
      });
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const selectStage = (stageId: string) => {
    setActiveStageId(stageId);
    setIsPlaying(false);
  };

  const moveStage = (direction: -1 | 1) => {
    const index = STAGE_IDS.indexOf(activeStageId as (typeof STAGE_IDS)[number]);
    const next = Math.max(0, Math.min(STAGE_IDS.length - 1, index + direction));
    setActiveStageId(STAGE_IDS[next]);
    setIsPlaying(false);
  };

  return (
    <section id="science-of-cooling" aria-labelledby="cycle-title" className="bg-charcoal py-20 sm:py-28">
      <div className="container-editorial">
        <div className="mb-12 grid gap-6 border-b border-gunmetal pb-8 sm:mb-14 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-7">
            <p className="tech-label mb-4 text-steel">The science of cooling</p>
            <h2 id="cycle-title" className="display-section max-w-[14ch] text-ice">Cooling moves heat through a continuous cycle.</h2>
          </div>
          <p className="body max-w-[48ch] text-silver sm:col-span-5 sm:justify-self-end">
            Follow the four main stages and see how pressure and heat change around the circuit.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden border border-gunmetal bg-pure p-2 sm:p-5">
              <RefrigerantFlow activeStage={activeStageId} isAnimating={isPlaying && !reducedMotion} />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-gunmetal pb-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-silver">
                <span className="inline-flex items-center gap-2"><i className="h-2 w-2 bg-brand-blue" aria-hidden="true" />High-pressure vapour</span>
                <span className="inline-flex items-center gap-2"><i className="h-2 w-2 bg-brand-cyan" aria-hidden="true" />High-pressure liquid</span>
                <span className="inline-flex items-center gap-2"><i className="h-2 w-2 bg-steel" aria-hidden="true" />Low-pressure return</span>
              </div>
              <CyclePlaybackControls
                isPlaying={isPlaying}
                onPlayPause={() => setIsPlaying((playing) => !playing)}
                onPrev={() => moveStage(-1)}
                onNext={() => moveStage(1)}
                activeStage={activeStageId}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <CycleStageDetails stage={activeStage} refrigerant={{ inlet: activeStage.inlet, outlet: activeStage.outlet }} />
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <CycleStageNavigation stages={CYCLE_STAGES} activeStageId={activeStageId} onStageSelect={selectStage} />
        </div>
      </div>
    </section>
  );
}
