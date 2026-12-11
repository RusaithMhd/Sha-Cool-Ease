"use client";

import type { CycleStage } from "@/types";

interface CycleStageNavigationProps {
  stages: CycleStage[];
  activeStageId: string;
  onStageSelect: (stageId: string) => void;
}

export function CycleStageNavigation({ stages, activeStageId, onStageSelect }: CycleStageNavigationProps) {
  return (
    <div role="group" aria-label="Choose a refrigeration cycle stage" className="grid grid-cols-2 border-t border-gunmetal sm:grid-cols-4">
      {stages.map((stage) => {
        const selected = stage.id === activeStageId;
        return (
          <button
            key={stage.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onStageSelect(stage.id)}
            className={`group flex min-h-[76px] items-center gap-3 border-b border-gunmetal px-3 py-3 text-left transition-colors sm:min-h-[88px] sm:border-r sm:px-5 last:sm:border-r-0 focus-visible:outline-brand-cyan ${selected ? "text-ice" : "text-steel hover:text-silver"}`}
          >
            <span className={`font-mono text-xs ${selected ? "text-brand-cyan" : "text-steel"}`}>{stage.step}</span>
            <span className="min-w-0">
              <span className="block text-sm font-medium sm:text-base">{stage.title}</span>
              <span className="mt-1 block truncate text-xs text-steel">{stage.process}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
