"use client";

import { FastForward, Pause, Play, Rewind } from "lucide-react";

interface CyclePlaybackControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  activeStage: string;
}

const STAGE_ORDER = ["compressor", "condenser", "expansion", "evaporator"];

export function CyclePlaybackControls({ isPlaying, onPlayPause, onPrev, onNext, activeStage }: CyclePlaybackControlsProps) {
  const currentIndex = STAGE_ORDER.indexOf(activeStage);

  return (
    <div className="flex items-center gap-2" aria-label="Cycle playback controls">
      <button type="button" onClick={onPrev} disabled={currentIndex <= 0} aria-label="Previous stage" className="inline-flex h-11 w-11 items-center justify-center border border-gunmetal text-silver transition-colors hover:border-silver hover:text-brand-cyan disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-brand-cyan">
        <Rewind className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" onClick={onPlayPause} aria-label={isPlaying ? "Pause cycle" : "Play cycle"} aria-pressed={isPlaying} className="inline-flex h-11 w-11 items-center justify-center bg-ice text-pure transition-colors hover:bg-white focus-visible:outline-brand-cyan">
        {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
      </button>
      <button type="button" onClick={onNext} disabled={currentIndex >= STAGE_ORDER.length - 1} aria-label="Next stage" className="inline-flex h-11 w-11 items-center justify-center border border-gunmetal text-silver transition-colors hover:border-silver hover:text-brand-cyan disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-brand-cyan">
        <FastForward className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
