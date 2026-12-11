import type { StageDefinition } from "../sections/RefrigerationCycleSection";

interface RefrigerantState {
  inlet: string;
  outlet: string;
}

interface CycleStageDetailsProps {
  stage?: StageDefinition;
  refrigerant: RefrigerantState;
}

export function CycleStageDetails({ stage, refrigerant }: CycleStageDetailsProps) {
  if (!stage) return null;

  return (
    <div aria-live="polite" className="border-t border-gunmetal pt-6 lg:border-t-0 lg:pt-0">
      <p className="tech-label mb-4 text-brand-cyan">{stage.label}</p>
      <h3 className="display-sub mb-4 text-ice">{stage.title}</h3>
      <p className="body mb-8 max-w-[52ch] text-silver">{stage.description}</p>

      <dl className="grid grid-cols-2 gap-5 border-y border-gunmetal py-5">
        <div>
          <dt className="tech-label mb-2 text-steel">Inlet state</dt>
          <dd className="text-sm leading-relaxed text-ice">{refrigerant.inlet}</dd>
        </div>
        <div>
          <dt className="tech-label mb-2 text-steel">Outlet state</dt>
          <dd className="text-sm leading-relaxed text-ice">{refrigerant.outlet}</dd>
        </div>
      </dl>

      <p className="mt-5 text-sm text-silver">
        Component: <span className="text-ice">{stage.equipment}</span>
      </p>
    </div>
  );
}
