import { PROCESS_STAGES } from "@/content/site-data";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="process-title"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
            Project Delivery
          </p>
          <h2 id="process-title" className="display-section text-ice">
            From Concept to Commissioning
          </h2>
          <p className="body text-silver">
            A structured six-stage delivery process covering initial consultation, engineering
            design, equipment coordination, installation, commissioning and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-[8px] border border-gunmetal bg-charcoal p-6 space-y-2.5"
            >
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-blue">
                {stage.step}
              </span>
              <h3 className="text-lg font-semibold text-ice">{stage.title}</h3>
              <p className="text-sm leading-relaxed text-silver">{stage.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
