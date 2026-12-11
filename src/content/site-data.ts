import type {
  CycleStage,
  EquipmentItem,
  IndustryItem,
  InsightArticle,
  ProcessStage,
  ProjectBrief,
  ServiceItem,
} from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "commercial-refrigeration",
    title: "Commercial Refrigeration",
    shortTitle: "Commercial",
    summary:
      "Precision cooling architecture for commercial premises, engineered for thermal stability, low acoustic footprint and dependable continuous operation.",
    overview:
      "SHA CoolEase LTD designs, specifies and installs commercial refrigeration systems tailored to the operational duty cycle of UK retail, hospitality and food-handling environments.",
    engineeringFocus: [
      "Matched condensing and evaporating capacities",
      "Controlled suction and head-pressure regulation",
      "Service-accessible pipework and isolation manifolds",
      "Compliant refrigerant selection and leak-integrity testing",
    ],
    deliverables: [
      "Load assessment and equipment sizing",
      "Supply, installation and pressure testing",
      "Commissioning and operational handover documentation",
    ],
    image: "/assets/images/production/r01-commercial-refrigeration-back-of-house.webp",
    imageAlt: "Illustrative commercial refrigeration condensing equipment beside an insulated walk-in cold room",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    number: "02",
    slug: "industrial-refrigeration",
    title: "Industrial Refrigeration",
    shortTitle: "Industrial",
    summary:
      "Heavy-duty screw and reciprocating compressor packages, skid-mounted racks and process cooling plants designed for demanding thermal loads.",
    overview:
      "Built around structural steel base skids, twin-screw compression cores, brazed-plate heat exchangers and precision control manifolds for sustained industrial performance.",
    engineeringFocus: [
      "High-capacity compressor rack and skid engineering",
      "Oil separation, filtration and return management",
      "Process chilled-water and secondary-loop heat exchange",
      "Vibration isolation and acoustic enclosure integration",
    ],
    deliverables: [
      "Bespoke plant room & skid mechanical layout",
      "Pipework fabrication, brazing and NDT verification",
      "Full control integration and staged load commissioning",
    ],
    image: "/assets/images/services/industrial-refrigeration.webp",
    imageAlt: "Industrial refrigeration plant room with stainless manifolds and compressors",
  },
  {
    number: "03",
    slug: "cold-room-solutions",
    title: "Cold Room Solutions",
    shortTitle: "Cold Rooms",
    summary:
      "Insulated chiller and freezer rooms, monoblock units and split-system walk-in enclosures engineered to hold tight temperature tolerances.",
    overview:
      "From modular walk-in chillers to sub-zero freezer rooms and monoblock installations, every chamber is engineered to minimise thermal bridging and moisture ingress.",
    engineeringFocus: [
      "Chiller and sub-zero freezer room configurations",
      "Monoblock and remote split-system refrigeration",
      "Air-throw velocity profiling and defrost management",
      "Insulated panel sealing, vapour barriers and door heating",
    ],
    deliverables: [
      "Thermal envelope specification and chamber layout",
      "Evaporator and condensing system installation",
      "Pull-down verification and temperature calibration",
    ],
    image: "/assets/images/production/r02-walk-in-cold-room-solution.webp",
    imageAlt: "Illustrative insulated walk-in cold room with hygienic panels, evaporator and organized storage",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    number: "04",
    slug: "installation",
    title: "Installation and Commissioning",
    shortTitle: "Installation",
    summary:
      "Disciplined mechanical installation, nitrogen-purged brazing, strength and tightness testing, evacuation and instrumented commissioning.",
    overview:
      "Every installation follows strict mechanical sequencing — ensuring pipework cleanliness, vibration control, oil management and verifiable thermodynamic balance from day one.",
    engineeringFocus: [
      "Skid positioning, alignment and anti-vibration mounting",
      "Oxygen-free nitrogen-purged copper pipework brazing",
      "Pressure testing, deep vacuum dehydration and charging",
      "Superheat, subcooling and safety cut-out verification",
    ],
    deliverables: [
      "Method statements and site installation programme",
      "Pressure-test and evacuation log records",
      "Signed commissioning sheet and operator briefing",
    ],
    image: "/assets/images/production/r13-refrigeration-installation-engineer.webp",
    imageAlt: "Illustrative refrigeration engineer safely installing copper pipework beside a refrigeration skid",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    number: "05",
    slug: "maintenance",
    title: "Service and Maintenance",
    shortTitle: "Maintenance",
    summary:
      "Structured preventive maintenance, mechanical inspections, fault diagnosis and corrective breakdown engineering to safeguard uptime.",
    overview:
      "Proactive inspection of bearings, valve plates, oil quality, condenser heat-transfer surfaces and electrical windings prevents costly unplanned thermal drift.",
    engineeringFocus: [
      "Scheduled mechanical and thermodynamic health checks",
      "Coil cleaning, refrigerant charge and oil-level verification",
      "Electrical terminal, contactor and motor winding inspection",
      "Root-cause fault diagnosis and component replacement",
    ],
    deliverables: [
      "Planned preventive inspection schedule",
      "Condition reports with prioritised technical actions",
      "Reactive diagnostic and repair support",
    ],
    image: "/assets/images/production/r15-refrigeration-preventive-maintenance-inspection.webp",
    imageAlt: "Illustrative service engineer inspecting an industrial refrigeration compressor with a condition-monitoring instrument",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    number: "06",
    slug: "energy-efficiency",
    title: "Energy Efficiency",
    shortTitle: "Efficiency",
    summary:
      "Thermodynamic optimisation, condenser head-pressure discipline, heat recovery integration and lifecycle tuning for existing and new plant.",
    overview:
      "Rather than relying on generic assumptions, we evaluate actual operating pressures, superheat stability, airflow restriction and plant staging to reduce wasted electrical input.",
    engineeringFocus: [
      "Floating head-pressure and suction-setpoint review",
      "Heat-exchanger fouling inspection and delta-T balancing",
      "Waste heat recovery feasibility assessment",
      "Compressor staging and lifecycle retrofit planning",
    ],
    deliverables: [
      "Site thermodynamic & operating-profile review",
      "Targeted mechanical and control improvement roadmap",
      "Post-adjustment performance verification",
    ],
    image: "/assets/images/production/r17-refrigeration-heat-recovery-plant.webp",
    imageAlt: "Illustrative industrial refrigeration heat-recovery system with plate exchanger, insulated pipework and energy meter",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
];

export const EQUIPMENT_SHOWCASE: EquipmentItem[] = [
  {
    id: "industrial-compressors",
    code: "EQ-01",
    title: "Industrial Compressors",
    category: "Compression Core",
    summary:
      "Twin-screw and multi-cylinder reciprocating compression assemblies engineered for stable mass flow across varying suction pressures.",
    engineeringNotes:
      "Modelled directly from the SHA CoolEase LTD 3D master assembly: intermeshing helical screw rotors, tapered roller bearings, spring-loaded discharge valve deck, copper-wound stator and skid-mounted oil separator.",
    image: "/assets/images/equipment/compressor-exploded.webp",
    imageAlt: "Exploded industrial screw compressor skid on charcoal background",
    hasInteractive3D: true,
    hotspots: [
      {
        id: "rotors",
        code: "HS-01",
        label: "Helical Twin-Screw Rotors",
        x: 37,
        y: 51,
        detail:
          "Precision-machined male and female helical rotors compress refrigerant vapour smoothly with minimal pulsation.",
      },
      {
        id: "valves",
        code: "HS-02",
        label: "Spring-Loaded Valve Deck",
        x: 37,
        y: 30,
        detail:
          "Eight helical compression springs and brass retainers regulate discharge flow and protect against back-pressure.",
      },
      {
        id: "stator",
        code: "HS-03",
        label: "Copper-Wound Motor Stator",
        x: 68,
        y: 52,
        detail:
          "Eighteen heavy copper stator windings and laminated silicon-steel rotor core deliver sustained shaft torque.",
      },
      {
        id: "separator",
        code: "HS-04",
        label: "Vertical Oil Separator",
        x: 73,
        y: 66,
        detail:
          "Separates entrained lubricating oil from hot discharge gas and returns it via the dedicated copper return loop.",
      },
    ],
  },
  {
    id: "condensers",
    code: "EQ-02",
    title: "Condensers",
    category: "Heat Rejection",
    summary:
      "Air-cooled finned-tube and axial-fan condenser banks built to reject compressor heat reliably across UK seasonal ambients.",
    engineeringNotes:
      "High-surface-area aluminium fin banks paired with copper hairpin tubing and guarded multi-blade axial fans maintain stable condensing temperatures.",
    image: "/assets/images/equipment/condenser-skid.webp",
    imageAlt: "Refrigeration skid with finned condenser fan bank and compressor",
    hotspots: [
      {
        id: "fans",
        code: "HS-01",
        label: "Axial Fan Array",
        x: 28,
        y: 15,
        detail:
          "Draws ambient air uniformly across the finned coil matrix for controlled heat rejection.",
      },
      {
        id: "coil",
        code: "HS-02",
        label: "Copper-Finned Coil Matrix",
        x: 29,
        y: 33,
        detail:
          "Transfers latent heat from high-pressure refrigerant vapour to condense into liquid.",
      },
    ],
  },
  {
    id: "evaporators",
    code: "EQ-03",
    title: "Evaporators",
    category: "Heat Absorption",
    summary:
      "Forced-draught unit coolers and air-handling coils engineered for even cold-room air distribution and controlled defrost cycles.",
    engineeringNotes:
      "Optimised fin spacing prevents premature frost bridging in sub-zero chambers while maintaining gentle air velocity around stored product.",
    image: "/assets/images/production/r03-ceiling-unit-cooler-evaporator.webp",
    imageAlt: "Illustrative ceiling-mounted cold-room unit cooler with guarded fans and finned coil",
    imageWidth: 2048,
    imageHeight: 1536,
    imageIsIllustrative: true,
    hotspots: [
      {
        id: "airflow",
        code: "HS-01",
        label: "Triple Axial Air Movers",
        x: 76,
        y: 28,
        detail:
          "Circulates chilled air across storage zones while drawing heat across the boiling refrigerant coil.",
      },
    ],
  },
  {
    id: "heat-exchangers",
    code: "EQ-04",
    title: "Heat Exchangers",
    category: "Thermal Transfer",
    summary:
      "Stainless steel brazed-plate and shell-and-tube heat exchangers for secondary glycol loops, chillers and heat recovery.",
    engineeringNotes:
      "Corrugated stainless plate stacks promote turbulent counter-flow heat transfer within an ultra-compact skid footprint.",
    image: "/assets/images/equipment/plate-heat-exchanger.webp",
    imageAlt: "Brazed-plate stainless steel heat exchanger and manifold assembly",
    hotspots: [
      {
        id: "plates",
        code: "HS-01",
        label: "Corrugated Plate Stack",
        x: 16,
        y: 44,
        detail:
          "Alternating stainless channels isolate primary refrigerant from secondary process fluid.",
      },
      {
        id: "gauges",
        code: "HS-02",
        label: "Suction Gauge Manifold",
        x: 24,
        y: 24,
        detail:
          "Dual analogue pressure gauges provide direct mechanical verification alongside electronic transducers.",
      },
    ],
  },
  {
    id: "expansion-valves",
    code: "EQ-05",
    title: "Expansion Valves",
    category: "Flow Metering",
    summary:
      "Thermostatic and electronic expansion valves regulating liquid refrigerant feed and evaporator superheat with precision.",
    engineeringNotes:
      "Positioned downstream of the filter drier to drop high-pressure liquid to controlled evaporating pressure without slugging.",
    image: "/assets/images/production/r04-refrigerant-expansion-valve-assembly.webp",
    imageAlt: "Illustrative thermostatic expansion valve, sensing bulb and filter drier on copper refrigeration pipework",
    imageWidth: 2048,
    imageHeight: 1536,
    imageIsIllustrative: true,
    hotspots: [
      {
        id: "txv",
        code: "HS-01",
        label: "Brass Metering Valve Body",
        x: 58,
        y: 74,
        detail:
          "Meters liquid refrigerant across an orifice to create the pressure drop required for evaporation.",
      },
      {
        id: "drier",
        code: "HS-02",
        label: "Inline Filter Drier",
        x: 36,
        y: 74,
        detail:
          "Captures moisture and particulate debris before refrigerant reaches the precision valve orifice.",
      },
    ],
  },
  {
    id: "control-systems",
    code: "EQ-06",
    title: "Refrigeration Control Systems",
    category: "Instrumentation & Safety",
    summary:
      "Integrated pressure protection, temperature telemetry, defrost scheduling and compressor staging panels.",
    engineeringNotes:
      "Combines digital setpoint control with fail-safe mechanical high/low pressure switches and isolation lockouts.",
    image: "/assets/images/production/r05-industrial-refrigeration-control-cabinet.webp",
    imageAlt: "Illustrative industrial refrigeration control cabinet with HMI and neatly routed wiring beside plant",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
    hotspots: [
      {
        id: "panel",
        code: "HS-01",
        label: "HMI & Safety Isolator Panel",
        x: 69,
        y: 63,
        detail:
          "Centralises compressor staging, alarm logging and emergency isolation at the skid perimeter.",
      },
    ],
  },
];

export const CYCLE_STAGES: CycleStage[] = [
  {
    id: "compressor",
    step: "01",
    title: "Compression",
    process: "Low-pressure vapour → High-pressure hot gas",
    thermalState: "warm",
    summary:
      "The compressor draws cool, low-pressure refrigerant vapour from the evaporator and elevates both its pressure and temperature.",
    engineeringDetail:
      "By raising saturation temperature above ambient air or water temperature, the compressor enables heat to be rejected outside the cooled space.",
  },
  {
    id: "condenser",
    step: "02",
    title: "Heat Rejection",
    process: "High-pressure hot gas → High-pressure subcooled liquid",
    thermalState: "warm",
    summary:
      "Inside the condenser, heat absorbed from the cooled environment plus the work of compression is rejected to ambient air or cooling water.",
    engineeringDetail:
      "As thermal energy leaves the coil, the refrigerant condenses cleanly from superheated vapour into high-pressure liquid.",
  },
  {
    id: "expansion",
    step: "03",
    title: "Expansion",
    process: "High-pressure liquid → Low-pressure cold mixture",
    thermalState: "transition",
    summary:
      "The expansion valve meters high-pressure liquid across a precision restriction, causing an immediate pressure and temperature drop.",
    engineeringDetail:
      "Controlled superheat modulation ensures the evaporator receives the exact mass flow required for the instantaneous thermal load.",
  },
  {
    id: "evaporator",
    step: "04",
    title: "Heat Absorption",
    process: "Low-pressure cold mixture → Low-pressure dry vapour",
    thermalState: "cool",
    summary:
      "Cold liquid refrigerant boils inside the evaporator coil, absorbing latent heat from the cold room air or process fluid.",
    engineeringDetail:
      "Slightly superheated dry vapour exits the evaporator and returns cleanly to the compressor suction port to repeat the closed loop.",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "food-beverage",
    code: "IND-01",
    name: "Food & Beverage",
    summary:
      "Hygienic process cooling, blast chilling and temperature-controlled production storage engineered for strict food-safety compliance.",
    requirements: [
      "Tight temperature band stability during peak batch loading",
      "Washdown-resilient stainless housings and hygienic drainage",
      "Reliable defrost recovery to protect product surface integrity",
    ],
    relatedServices: ["industrial-refrigeration", "cold-room-solutions", "maintenance"],
    image: "/assets/images/industries/plant-environment.webp",
    imageAlt: "Industrial food and beverage refrigeration plant facility",
  },
  {
    id: "retail",
    code: "IND-02",
    name: "Retail",
    summary:
      "Low-noise back-of-house condensing plant, display-case refrigeration and modular walk-in cold rooms for retail estates.",
    requirements: [
      "Quiet outdoor condensing profiles for urban and mixed-use sites",
      "Fast recovery across high door-opening frequency",
      "Planned preventive servicing to protect stock continuity",
    ],
    relatedServices: ["commercial-refrigeration", "cold-room-solutions", "maintenance"],
    image: "/assets/images/production/r08-retail-refrigerated-display-cases.webp",
    imageAlt: "Illustrative refrigerated display cases along a clean grocery retail aisle",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    id: "hospitality",
    code: "IND-03",
    name: "Hospitality",
    summary:
      "Compact cellar cooling, kitchen walk-in chillers, freezer rooms and monoblock systems built for continuous service.",
    requirements: [
      "Space-efficient monoblock and split condensing layouts",
      "Consistent cellar and prep-room temperature holding",
      "Clean, accessible installation around working kitchens",
    ],
    relatedServices: ["commercial-refrigeration", "cold-room-solutions", "installation"],
    image: "/assets/images/production/r09-hospitality-walk-in-chiller-kitchen.webp",
    imageAlt: "Illustrative restaurant back-of-house kitchen beside an insulated walk-in chiller",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    id: "cold-storage",
    code: "IND-04",
    name: "Cold Storage",
    summary:
      "Large-volume chilled and sub-zero storage chambers with multi-evaporator air distribution and redundant compressor racks.",
    requirements: [
      "High-efficiency vapour sealing and thermal envelope discipline",
      "Staged multi-compressor capacity modulation",
      "Continuous temperature monitoring and alarm readiness",
    ],
    relatedServices: ["cold-room-solutions", "industrial-refrigeration", "energy-efficiency"],
    image: "/assets/images/production/r18-cold-storage-warehouse-aisle.webp",
    imageAlt: "Illustrative cold-storage warehouse aisle with insulated enclosure, pallet racking and evaporator bank",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    id: "logistics",
    code: "IND-05",
    name: "Logistics",
    summary:
      "Temperature-controlled loading bays, cross-docking chillers and distribution hub refrigeration built for heavy throughput.",
    requirements: [
      "Rapid thermal pull-down after frequent dock door cycles",
      "Robust mechanical plant built for multi-shift operation",
      "Clear service access minimising bay disruption",
    ],
    relatedServices: ["industrial-refrigeration", "cold-room-solutions", "maintenance"],
    image: "/assets/images/production/r11-cold-chain-logistics-distribution-hub.webp",
    imageAlt: "Illustrative temperature-controlled distribution warehouse with insulated loading bays",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    id: "manufacturing",
    code: "IND-06",
    name: "Manufacturing",
    summary:
      "Process chilled-water skids, heat-exchanger loops and industrial plant cooling supporting continuous manufacturing lines.",
    requirements: [
      "Close-tolerance secondary fluid temperatures via brazed-plate exchangers",
      "High mechanical reliability under variable process demand",
      "Opportunity for process heat recovery integration",
    ],
    relatedServices: ["industrial-refrigeration", "energy-efficiency", "installation"],
    image: "/assets/images/equipment/plate-heat-exchanger.webp",
    imageAlt: "Manufacturing process chiller heat exchanger skid",
  },
  {
    id: "healthcare",
    code: "IND-07",
    name: "Healthcare",
    summary:
      "Controlled-environment refrigeration and cold storage rooms designed around reliability, redundancy and audit traceability.",
    requirements: [
      "Dual-circuit resilience and failover readiness",
      "Accurate instrumentation calibration and commissioning records",
      "Documented preventive maintenance schedules",
    ],
    relatedServices: ["cold-room-solutions", "installation", "maintenance"],
    image: "/assets/images/production/r10-healthcare-cold-chain-storage.webp",
    imageAlt: "Illustrative clinical cold-chain room with medical refrigeration cabinets and temperature monitoring",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Consultation",
    summary:
      "Defining thermal duty, operational schedule, spatial constraints and regulatory obligations.",
    detail:
      "Every brief begins with engineering clarity — establishing product load, ambient envelope, target holding temperatures and future expansion allowances.",
    image: "/assets/images/production/r16-refrigeration-engineering-consultation.webp",
    imageAlt: "Illustrative refrigeration engineer and client representative reviewing a site plan in an industrial facility",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    step: "02",
    title: "Site Assessment",
    summary:
      "Measuring electrical capacity, plant-room access, pipework routes and heat-rejection clearance.",
    detail:
      "Detailed site surveying identifies structural mounting points, acoustic boundaries and airflow paths before fabrication or ordering begins.",
    image: "/assets/images/production/r20-refrigeration-site-assessment-survey.webp",
    imageAlt: "Illustrative engineer measuring clearances around refrigeration plant during a site assessment",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    step: "03",
    title: "System Design",
    summary:
      "Selecting compressors, heat exchangers, controls and pipework geometry for balanced thermodynamic flow.",
    detail:
      "Equipment is matched across compression, condensation and evaporation stages to prevent short-cycling, oil starvation and pressure drops.",
    image: "/assets/images/equipment/compressor-exploded.webp",
    imageAlt: "Exploded 3D engineering layout of compressor skid sub-assemblies",
  },
  {
    step: "04",
    title: "Installation",
    summary:
      "Executing skid placement, nitrogen-purged brazing, pressure testing and electrical termination.",
    detail:
      "Clean mechanical execution keeps oxides and moisture out of the refrigerant circuit while protecting structural integrity.",
    image: "/assets/images/production/r13-refrigeration-installation-engineer.webp",
    imageAlt: "Illustrative refrigeration engineer safely installing copper pipework beside a refrigeration skid",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    step: "05",
    title: "Commissioning",
    summary:
      "Verifying deep vacuum, refrigerant charge, superheat, subcooling and safety interlocks under load.",
    detail:
      "Every pressure gauge, safety cut-out and control loop is tested and recorded before formal operational handover.",
    image: "/assets/images/production/r14-refrigeration-commissioning-gauge-check.webp",
    imageAlt: "Illustrative commissioning engineer verifying refrigeration pressures and temperatures with calibrated instruments",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
  {
    step: "06",
    title: "Maintenance",
    summary:
      "Sustaining long-term efficiency and mechanical longevity through structured scheduled servicing.",
    detail:
      "Periodic mechanical inspection preserves heat-transfer efficiency, oil cleanliness and early fault detection.",
    image: "/assets/images/production/r15-refrigeration-preventive-maintenance-inspection.webp",
    imageAlt: "Illustrative service engineer inspecting an industrial refrigeration compressor with a condition-monitoring instrument",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
  },
];

export const FEATURED_PROJECTS: ProjectBrief[] = [
  {
    slug: "chilled-process-skid-brief",
    code: "BRIEF-01 · PLACEHOLDER",
    title: "Dual-Stage Process Chiller Skid",
    sector: "Industrial Manufacturing",
    statusNote:
      "Illustrative Engineering Brief (Development Placeholder — awaiting verified client case study)",
    location: "United Kingdom (Template)",
    scopeSummary: "Skid-mounted screw compressor & brazed-plate secondary loop architecture",
    overview:
      "Illustrative architectural brief demonstrating how SHA CoolEase LTD structures skid-mounted industrial refrigeration packages combining twin-screw compression, oil separation and brazed-plate heat exchange.",
    challenge:
      "Maintaining tight secondary-fluid supply stability within constrained plant-room floor space while keeping service clearances unobstructed.",
    solution:
      "A unified structural I-beam base skid integrating anti-vibration mounts, lower-rail liquid filtration, accessible gauge manifolds and modular top-access compressor valve decks.",
    scopeItems: [
      "Structural steel skid layout and vibration isolation",
      "Brazed-plate heat exchanger integration",
      "Dual-gauge suction manifold and oil return loop",
      "Commissioning and operational handover documentation",
    ],
    outcomeNote:
      "Placeholder brief only — verified client performance metrics and commissioning figures will be published once supplied.",
    image: "/assets/images/projects/project-skid.webp",
    imageAlt: "Skid-mounted industrial refrigeration assembly with plate heat exchanger",
    gallery: [
      {
        src: "/assets/images/hero/hero-skid.webp",
        alt: "Assembled compressor skid perspective",
        caption: "Assembled steel skid layout with oil separator and copper liquid circuit.",
      },
      {
        src: "/assets/images/equipment/compressor-exploded.webp",
        alt: "Exploded mechanical architecture",
        caption: "Serviceable top valve deck, helical screw rotors and motor stator layout.",
      },
    ],
  },
  {
    slug: "multi-rack-cold-storage-brief",
    code: "BRIEF-02 · PLACEHOLDER",
    title: "Multi-Zone Cold Storage Plant",
    sector: "Cold Storage & Logistics",
    statusNote:
      "Illustrative Engineering Brief (Development Placeholder — awaiting verified client case study)",
    location: "United Kingdom (Template)",
    scopeSummary: "Centralised chiller & sub-zero rack distribution with overhead condensers",
    overview:
      "Illustrative engineering framework for multi-chamber cold storage facilities requiring segregated chiller and freezer circuits connected to overhead condenser banks.",
    challenge:
      "Balancing continuous 24-hour storage demands across zones with differing defrost schedules and ambient heat-rejection loads.",
    solution:
      "Centralised stainless steel header manifolds, modular compressor racks with isolated maintenance loops, and structured control-panel telemetry.",
    scopeItems: [
      "Centralised plant-room pipework and stainless headers",
      "Elevated multi-fan condenser bank layout",
      "Control cabinet integration and alarm staging",
    ],
    outcomeNote:
      "Placeholder brief only — verified site outcomes will replace template copy prior to launch.",
    image: "/assets/images/production/r19-multi-zone-cold-storage-plant-concept.webp",
    imageAlt: "Illustrative multi-zone cold-storage concept connecting insulated chambers to a centralized refrigeration rack",
    imageWidth: 2560,
    imageHeight: 1440,
    imageIsIllustrative: true,
    gallery: [
      {
        src: "/assets/images/projects/project-chiller.webp",
        alt: "Plant room manifold view",
        caption: "Insulated and stainless header pipework distribution.",
      },
      {
        src: "/assets/images/equipment/condenser-skid.webp",
        alt: "Condenser and evaporator balance",
        caption: "Matched condenser and unit-cooler airflow staging.",
      },
    ],
  },
  {
    slug: "modular-cold-room-monoblock-brief",
    code: "BRIEF-03 · PLACEHOLDER",
    title: "Modular Chiller & Freezer Suite",
    sector: "Food & Beverage / Retail",
    statusNote:
      "Illustrative Engineering Brief (Development Placeholder — awaiting verified client case study)",
    location: "United Kingdom (Template)",
    scopeSummary: "Walk-in insulated chambers paired with monoblock and split refrigeration",
    overview:
      "Representative commercial cold-room installation framework covering insulated panel assembly, vapour sealing, and compact refrigeration units.",
    challenge:
      "Delivering reliable temperature holding within tight back-of-house commercial footprints without complex remote plant routing.",
    solution:
      "Precision-sealed cold room envelopes paired with serviceable commercial condensing equipment and calibrated digital thermostats.",
    scopeItems: [
      "Insulated chiller and freezer room specification",
      "Monoblock or split-system installation",
      "Pull-down testing and handover briefing",
    ],
    outcomeNote:
      "Placeholder brief only — client sign-off required before attributing completed sites.",
    image: "/assets/images/production/r12-modular-chiller-freezer-suite-concept.webp",
    imageAlt: "Illustrative modular suite concept with separate insulated chiller and freezer chambers",
    imageWidth: 2560,
    imageHeight: 1440,
    imageIsIllustrative: true,
    gallery: [
      {
        src: "/assets/images/services/commercial-refrigeration.webp",
        alt: "Commercial refrigeration cycle skid",
        caption: "Compact cycle layout for commercial back-of-house environments.",
      },
    ],
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "superheat-and-compressor-longevity",
    code: "NOTE-01",
    category: "Thermodynamics",
    title: "Why Stable Superheat Protects Compressor Bearings and Valves",
    summary:
      "An engineering look at liquid floodback prevention, oil viscosity preservation and expansion-valve tuning across variable cooling loads.",
    readTime: "4 min technical note",
    publishedNote: "Engineering Reference",
    image: "/assets/images/equipment/screw-rotors-macro.webp",
    imageAlt: "Macro view of helical twin-screw compressor rotors and bearings",
    sections: [
      {
        heading: "Preventing Liquid Floodback",
        body: "When an evaporator is overfed or airflow drops due to coil frosting, un-evaporated liquid refrigerant can travel down the suction line. In reciprocating and screw compressors alike, liquid dilutes bearing lubrication and places severe mechanical shock across valve plates and rotors.",
      },
      {
        heading: "Balancing Expansion Valve Response",
        body: "Maintaining a steady superheat band at the evaporator outlet ensures dry vapour returns to the compressor suction port while still utilising the maximum active surface area of the evaporator coil.",
      },
      {
        heading: "Commissioning Verification",
        body: "During commissioning and scheduled maintenance, simultaneous measurement of suction pressure and suction-line temperature allows engineers to verify true operating superheat rather than relying on uncalibrated controller estimates.",
      },
    ],
  },
  {
    slug: "condenser-fouling-and-head-pressure",
    code: "NOTE-02",
    category: "Efficiency",
    title: "Condenser Heat Rejection & Head-Pressure Discipline",
    summary:
      "How coil cleanliness, unobstructed airflow and calibrated fan staging keep compression ratios within design limits.",
    readTime: "3 min technical note",
    publishedNote: "Engineering Reference",
    image: "/assets/images/production/r06-condenser-coil-fouling-inspection.webp",
    imageAlt: "Illustrative refrigeration technician inspecting dust and grease on an air-cooled condenser coil",
    imageWidth: 2048,
    imageHeight: 1365,
    imageIsIllustrative: true,
    sections: [
      {
        heading: "The Cost of Elevated Discharge Pressure",
        body: "Every degree of unnecessary condensing temperature rise forces the compressor motor to work across a steeper pressure ratio, elevating discharge gas temperatures, accelerating oil breakdown and increasing electrical draw.",
      },
      {
        heading: "Airflow & Coil Maintenance",
        body: "Dust, grease and ambient debris packed into fine condenser fins restrict heat rejection dramatically. Scheduled fin cleaning and airflow clearance checks remain among the highest-impact preventive maintenance tasks.",
      },
    ],
  },
  {
    slug: "cold-room-envelope-integrity",
    code: "NOTE-03",
    category: "Cold Rooms",
    title: "Vapour Barriers, Door Discipline & Thermal Envelope Design",
    summary:
      "Why cold-room performance depends as much on panel joints, door seals and moisture control as on the refrigeration plant itself.",
    readTime: "4 min technical note",
    publishedNote: "Engineering Reference",
    image: "/assets/images/production/r07-cold-room-panel-vapour-barrier-detail.webp",
    imageAlt: "Illustrative insulated cold-room panel joint and hygienic door gasket showing a continuous thermal envelope",
    imageWidth: 2048,
    imageHeight: 1536,
    imageIsIllustrative: true,
    sections: [
      {
        heading: "Moisture Infiltration & Defrost Load",
        body: "Warm humid air entering through compromised gaskets or unsealed cable penetrations deposits frost directly onto evaporator fins, reducing heat transfer and lengthening energy-consuming defrost cycles.",
      },
      {
        heading: "Integrated Room Specification",
        body: "Specifying insulated wall thickness, heated freezer door frames and properly positioned evaporator air-throw paths as a single system ensures stable holding temperatures year-round.",
      },
    ],
  },
];
