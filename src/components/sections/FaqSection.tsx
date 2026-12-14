"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "What is a remote refrigeration system?",
    answer:
      "In a remote refrigeration system, display chillers or cold room evaporators sit inside the retail or storage area while the condensing unit or refrigeration pack is located externally or in a dedicated plant room. This removes compressor noise and heat rejection from the sales floor.",
  },
  {
    question: "Can you supply complete remote chiller installations?",
    answer:
      "Yes. SHA CoolEase LTD coordinates open-front multidecks, glass-door display cabinets, external condensing systems, insulated refrigeration pipework, control panels, installation and commissioning as a single engineered package.",
  },
  {
    question: "What is the difference between a walk-in chiller and a freezer room?",
    answer:
      "Walk-in chillers maintain positive chilled temperatures for fresh food, dairy, beverages or pharmaceuticals, whereas freezer rooms operate at sub-zero temperatures using thicker insulated panels, heated door frames and defrost-equipped evaporators.",
  },
  {
    question: "Can cold rooms be designed to specific dimensions?",
    answer:
      "Yes. Alongside modular cold rooms, we specify bespoke insulated panel layouts, hinged or sliding doors and matching refrigeration plant tailored to available site dimensions, access routes and storage loads.",
  },
  {
    question: "Do you provide refrigeration installation and commissioning?",
    answer:
      "Yes. Our engineering team delivers mechanical installation, brazed copper pipework, electrical and control integration, pressure testing, evacuation, refrigerant charging and formal system commissioning.",
  },
  {
    question: "Can you support existing refrigeration systems?",
    answer:
      "Yes. We provide structured preventive maintenance, coil cleaning, thermodynamic and electrical fault diagnosis, and corrective repairs for existing commercial and industrial refrigeration plant.",
  },
  {
    question: "What information is required for a quotation?",
    answer:
      "Helpful details include your UK location or postcode, solution type (Remote Chiller, Cold Room or Engineering Service), approximate room or cabinet dimensions, required operating temperature and preferred timescale.",
  },
  {
    question: "Do you provide ongoing maintenance services?",
    answer:
      "Yes. We offer planned preventive maintenance inspections, leak testing, head-pressure and superheat checks, and lifecycle servicing agreed to your facility requirements.",
  },
];

export function FaqSection({
  items = HOMEPAGE_FAQS,
  title = "Frequently Asked Questions",
  description = "Clear answers to common commercial refrigeration, remote chiller and cold room questions.",
}: {
  items?: FaqItem[];
  title?: string;
  description?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-label={title} className="border-t border-gunmetal bg-charcoal section-space">
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <h2 className="display-section text-ice">{title}</h2>
            <p className="body text-silver">{description}</p>
          </div>

          <div className="divide-y divide-gunmetal rounded-[8px] border border-gunmetal bg-pure lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16px] font-medium text-ice transition-colors hover:bg-charcoal/50"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-brand-blue transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-[15px] leading-relaxed text-silver">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
