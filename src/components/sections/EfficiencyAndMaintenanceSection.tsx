"use client";

import Image from "next/image";
import { RevealText } from "@/components/animations/RevealText";
import { MagneticButton } from "@/components/animations/MagneticButton";

const EFFICIENCY_TOPICS = [
  {
    code: "EFF-01",
    title: "System Optimisation",
    body: "Aligning compressor staging, evaporator superheat and condenser airflow with actual facility thermal loads.",
  },
  {
    code: "EFF-02",
    title: "Heat Recovery",
    body: "Evaluating high-grade discharge heat capture opportunities for process water pre-heating where viable.",
  },
  {
    code: "EFF-03",
    title: "Refrigerant Management",
    body: "Structured leak testing, tight brazed joints and charge verification aligned with UK compliance.",
  },
  {
    code: "EFF-04",
    title: "Equipment Lifecycle",
    body: "Reducing thermal and mechanical stress on bearings, valve plates and motors to extend service intervals.",
  },
];

const MAINTENANCE_PILLARS = [
  "Preventive maintenance inspections",
  "Equipment servicing & coil cleaning",
  "Thermodynamic & electrical fault diagnosis",
  "Corrective breakdown engineering",
];

export function EfficiencyAndMaintenanceSection() {
  return (
    <>
      {/* Section: Energy Efficiency */}
      <section
        aria-label="Energy Efficiency"
        className="border-t border-gunmetal bg-pure section-space"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            <div className="space-y-10 lg:col-span-6">
              <RevealText>
                <p className="tech-label text-steel">09 / THERMODYNAMIC DISCIPLINE</p>
                <h2 className="display-section mt-4 text-ice">
                  Operational
                  <br />
                  Efficiency.
                </h2>
              </RevealText>

              <p className="body max-w-xl text-silver/85 leading-[1.7]">
                Efficient refrigeration engineering is rooted in physics — clean heat-transfer
                surfaces, minimal pressure losses and disciplined control setpoints rather than
                speculative claims.
              </p>

              <div className="grid grid-cols-1 auto-rows-fr gap-5 sm:grid-cols-2">
                {EFFICIENCY_TOPICS.map((topic) => (
                  <div
                    key={topic.code}
                    className="border border-gunmetal/50 bg-charcoal p-6 space-y-3"
                  >
                    <span className="tech-label text-brand-cyan tracking-[0.08em]">{topic.code}</span>
                    <h3 className="display-sub font-medium text-ice">{topic.title}</h3>
                    <p className="body text-silver/80 leading-[1.6]">{topic.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden border border-gunmetal/50 bg-charcoal">
                <Image
                  src="/assets/images/production/r17-refrigeration-heat-recovery-plant.webp"
                  alt="Illustrative industrial refrigeration heat-recovery system with plate exchanger, insulated pipework and energy meter"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 z-10 border border-gunmetal/60 bg-pure/90 px-2 py-1 tech-label text-silver">
                  Illustrative visual
                </span>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gunmetal/50 pt-5">
                <span className="tech-label text-steel tracking-[0.08em]">
                  HEAT EXCHANGE · HEAD-PRESSURE BALANCE · LIFECYCLE TUNING
                </span>
                <MagneticButton
                  href="/services/energy-efficiency"
                  variant="secondary"
                  className="px-4 py-2 tech-label"
                >
                  Efficiency Engineering
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Maintenance & Support */}
      <section
        aria-label="Maintenance and Support"
        className="border-t border-gunmetal bg-charcoal section-space"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-gunmetal/50 bg-pure">
                <Image
                  src="/assets/images/equipment/valve-deck-open.webp"
                  alt="Exposed compressor valve deck springs and shaft coupling during inspection"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 space-y-10 lg:order-2 lg:col-span-6">
              <RevealText>
                <p className="tech-label text-steel">10 / LIFECYCLE SUPPORT</p>
                <h2 className="display-section mt-4 text-ice">
                  Maintenance
                  <br />
                  &amp; Servicing.
                </h2>
              </RevealText>

              <p className="body max-w-xl text-silver/85 leading-[1.7]">
                Scheduled mechanical inspection protects oil condition, valve integrity and motor
                windings before wear escalates into unscheduled plant downtime.
              </p>

              <ul className="divide-y divide-gunmetal/50 border-y border-gunmetal/50">
                {MAINTENANCE_PILLARS.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-center justify-between py-4 body text-silver/90"
                  >
                    <span>{item}</span>
                    <span className="tech-label text-steel tracking-[0.08em]">0{idx + 1}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4">
                <MagneticButton
                  href="/request-a-quote?service=Service%20and%20Maintenance"
                  variant="primary"
                >
                  Enquire About Maintenance
                </MagneticButton>
                <MagneticButton href="/services/maintenance" variant="secondary">
                  Service Details
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
