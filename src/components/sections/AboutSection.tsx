"use client";

import Image from "next/image";
import { RevealText } from "@/components/animations/RevealText";
import { MagneticButton } from "@/components/animations/MagneticButton";

export function AboutSection() {
  return (
    <section
      aria-label="About SHA CoolEase LTD"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column */}
          <div className="space-y-10 lg:col-span-5">
            <RevealText>
              <p className="tech-label text-steel">05 / ENGINEERING PHILOSOPHY</p>
              <h2 className="display-section mt-4 text-ice">
                Precision Is
                <br />
                Not Optional.
              </h2>
            </RevealText>

            <div className="space-y-6 border-t border-gunmetal/50 pt-8 body text-silver/85 leading-[1.75]">
              <p>
                Refrigeration plant operates continuously behind the scenes of critical food
                handling, cold storage and industrial production. When thermal stability slips,
                operational continuity is immediately compromised.
              </p>
              <p>
                SHA CoolEase LTD approaches commercial and industrial refrigeration with mechanical
                discipline — matching compressor capacity, clean nitrogen-purged pipework, chiller
                and freezer room insulation and calibrated controls as one coherent engineering
                system.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 border-y border-gunmetal/50 py-8 sm:grid-cols-2">
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">PRIMARY FOCUS</span>
                <p className="mt-2 body text-ice leading-[1.6]">
                  Commercial &amp; Industrial Refrigeration, Chiller &amp; Freezer Rooms, Monoblock
                  Systems
                </p>
              </div>
              <div>
                <span className="tech-label text-steel tracking-[0.08em]">GEOGRAPHIC COVERAGE</span>
                <p className="mt-2 body text-ice leading-[1.6]">United Kingdom</p>
              </div>
            </div>

            <MagneticButton href="/about" variant="secondary" cursorLabel="About">
              Explore Our Standards
            </MagneticButton>
          </div>

          {/* Right Asymmetrical Macro Mechanical Visuals */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 lg:col-span-7">
            <div className="sm:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-gunmetal/50 bg-charcoal">
                <Image
                  src="/assets/images/equipment/screw-rotors-macro.webp"
                  alt="Macro view of twin helical screw compressor rotors and roller bearings"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <p className="mt-3 tech-label text-steel tracking-[0.08em]">
                FIG 01 · TWIN-SCREW COMPRESSION GEOMETRY &amp; BEARING RACES
              </p>
            </div>

            <div className="sm:col-span-5 sm:mt-20">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-gunmetal/50 bg-charcoal">
                <Image
                  src="/assets/images/equipment/copper-stator-macro.webp"
                  alt="Copper motor stator coils and precision steel drive shaft coupling"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <p className="mt-3 tech-label text-steel tracking-[0.08em]">FIG 02 · COPPER STATOR &amp; COUPLING</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
