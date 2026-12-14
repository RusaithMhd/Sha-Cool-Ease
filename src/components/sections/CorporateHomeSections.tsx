import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EQUIPMENT_SHOWCASE, SERVICES } from "@/content/site-data";

export function CoreSolutionsSection() {
  const cards = [
    {
      title: "Remote Chillers",
      description:
        "Commercial refrigerated display solutions and centralised cooling for supermarkets, convenience stores and retail environments.",
      image: "/assets/images/production/r08-retail-refrigerated-display-cases.webp",
      alt: "Commercial remote multideck refrigerated display chillers in retail aisle",
      href: "/remote-chillers",
      cta: "Explore Remote Chillers",
    },
    {
      title: "Cold Rooms",
      description:
        "Complete walk-in chillers, freezer rooms, modular suites and bespoke temperature-controlled storage installations.",
      image: "/assets/images/production/r02-walk-in-cold-room-solution.webp",
      alt: "Commercial walk-in cold room with insulated panels, shelving and ceiling evaporator",
      href: "/cold-rooms",
      cta: "Explore Cold Rooms",
    },
    {
      title: "Refrigeration Engineering",
      description:
        "System design, technical specification, mechanical installation, commissioning, maintenance and energy optimisation.",
      image: "/assets/images/production/r13-refrigeration-installation-engineer.webp",
      alt: "Refrigeration engineer inspecting pipework and valves during commercial installation",
      href: "/engineering",
      cta: "Explore Engineering",
    },
  ];

  return (
    <section
      id="core-solutions"
      aria-label="Specialist Refrigeration Solutions"
      className="bg-charcoal section-space"
    >
      <div className="container-editorial space-y-12">
        {/* Company Introduction */}
        <div className="grid grid-cols-1 gap-6 border-b border-gunmetal pb-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-6">
            <p className="tech-label text-brand-blue">
              Specialist UK Refrigeration Business
            </p>
            <h2 className="display-section uppercase tracking-[-0.025em] text-ice">
              <span className="block font-extrabold">Three Specialisms.</span>
              <span className="block font-extralight text-brand-blue">
                One Engineering Partner.
              </span>
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-6">
            <p className="body text-silver">
              SHA CoolEase LTD specialises in remote refrigeration systems, walk-in cold rooms and
              commercial and industrial refrigeration engineering. From initial design and equipment
              supply through to installation, commissioning and ongoing maintenance, we deliver
              dependable systems tailored to UK businesses.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-brand-blue">
              <span>Design</span>
              <span>Supply</span>
              <span>Installation</span>
              <span>Commissioning</span>
              <span>Maintenance</span>
            </div>
          </div>
        </div>

        {/* Three Core Divisions */}
        <div className="space-y-6">
          <h3 className="display-sub text-ice">Specialist Refrigeration Solutions</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-pure transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-2.5">
                    <h4 className="text-xl font-semibold text-ice">{card.title}</h4>
                    <p className="text-[15px] leading-relaxed text-silver">{card.description}</p>
                  </div>
                  <Link
                    href={card.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RemoteChillersFeatureSection() {
  const highlights = [
    "Open-front & glass-door remote multideck chillers",
    "Supermarket & convenience store display cabinets",
    "Centralised refrigeration packs & external condensing units",
    "Reduced heat rejection and compressor noise in retail aisles",
    "Insulated refrigeration pipework & electronic temperature controls",
    "Full installation, pressure testing and commissioning",
  ];

  return (
    <section
      aria-label="Remote Chillers Feature"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              Primary Division 01 · Remote Chillers
            </p>
            <h2 className="display-section text-ice">Remote Refrigeration for Modern Retail</h2>
            <p className="body text-silver">
              Remote chiller systems position condensing equipment externally or in plant rooms,
              keeping retail sales areas quieter, cooler and more spacious while maintaining stable
              product temperatures across fresh produce, dairy, meat and chilled beverages.
            </p>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-silver">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/remote-chillers"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
              >
                <span>View Remote Chiller Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/request-a-quote?service=Commercial%20Refrigeration"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-gunmetal bg-pure px-6 py-3 text-[15px] font-semibold text-ice transition-colors hover:bg-charcoal"
              >
                Request a Remote Chiller Quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-gunmetal bg-charcoal">
              <Image
                src="/assets/images/production/r08-retail-refrigerated-display-cases.webp"
                alt="Supermarket aisle with remote open-front multideck and glass-door chillers"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ColdRoomsFeatureSection() {
  const highlights = [
    "Commercial & industrial walk-in chillers",
    "Sub-zero walk-in freezer rooms",
    "Modular & bespoke insulated cold storage rooms",
    "Cam-lock insulated panels, hinged & sliding cold room doors",
    "Monoblock & split refrigeration condensing systems",
    "Digital temperature controllers & evaporator assemblies",
  ];

  return (
    <section
      aria-label="Cold Rooms Feature"
      className="border-t border-gunmetal bg-charcoal section-space"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-gunmetal bg-pure">
              <Image
                src="/assets/images/production/r02-walk-in-cold-room-solution.webp"
                alt="Walk-in cold room with insulated panels, stainless steel shelving and ceiling unit cooler"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 space-y-5 lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              Primary Division 02 · Cold Rooms
            </p>
            <h2 className="display-section text-ice">Cold Rooms Built Around Your Business</h2>
            <p className="body text-silver">
              We deliver complete turnkey cold storage rooms configured around your exact site
              footprint, access requirements, product load and operating temperature — from modular
              kitchen chillers to multi-zone industrial freezer rooms.
            </p>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-silver">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/cold-rooms"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
              >
                <span>Explore Cold Room Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/request-a-quote?service=Cold%20Room%20Solutions"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-gunmetal bg-pure px-6 py-3 text-[15px] font-semibold text-ice transition-colors hover:bg-carbon"
              >
                Request a Cold Room Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompleteRangeAndServicesSection() {
  return (
    <section
      aria-label="Complete Refrigeration Solutions and Engineering Services"
      className="border-t border-gunmetal bg-pure section-space"
    >
      <div className="container-editorial space-y-14">
        {/* Engineering Overview Banner */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              Primary Division 03 · Refrigeration Engineering
            </p>
            <h2 className="display-section text-ice">Engineering Expertise at Every Stage</h2>
            <p className="body text-silver">
              Beyond supplying remote chillers and cold rooms, SHA CoolEase LTD provides complete
              commercial and industrial refrigeration engineering: load assessment, system design,
              mechanical &amp; electrical installation, commissioning, maintenance and energy
              optimisation.
            </p>
            <div className="pt-2">
              <Link
                href="/engineering"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-brand-blue px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-brand-navy"
              >
                <span>Explore Our Engineering Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-[8px] border border-gunmetal bg-charcoal p-5 transition-colors hover:border-brand-blue hover:bg-pure"
                >
                  <div>
                    <h3 className="text-base font-semibold text-ice group-hover:text-brand-blue">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-silver">{service.summary}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                    <span>View service</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Complete Refrigeration Equipment & Solutions Grid */}
        <div className="space-y-6 border-t border-gunmetal pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="display-sub text-ice">Complete Refrigeration Solutions</h3>
              <p className="mt-1 body text-silver">
                Explore our wider range of commercial and industrial refrigeration equipment
                categories.
              </p>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
            >
              <span>View All Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[8px] border border-gunmetal bg-pure"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-carbon">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                      {item.category}
                    </p>
                    <h4 className="text-lg font-semibold text-ice">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-silver">{item.summary}</p>
                  </div>
                  <Link
                    href="/solutions"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:text-brand-navy"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyShaCoolEaseSection() {
  const pillars = [
    {
      title: "Specialist Refrigeration Focus",
      text: "Dedicated solely to commercial and industrial refrigeration, remote chillers and cold rooms.",
    },
    {
      title: "Practical Engineering Approach",
      text: "Equipment selection and pipework layouts grounded in real thermal loads and site conditions.",
    },
    {
      title: "Complete Project Coordination",
      text: "Unified accountability from initial consultation and supply through to installation and commissioning.",
    },
    {
      title: "Lifecycle Service & Maintenance",
      text: "Preventive maintenance inspections, fault diagnostics and ongoing support to protect plant uptime.",
    },
  ];

  return (
    <section
      aria-label="Why SHA CoolEase and Maintenance Support"
      className="bg-[#102E3E] py-16 text-white lg:py-20"
    >
      <div className="container-editorial space-y-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#65c1db]">
              Why SHA CoolEase LTD
            </p>
            <h2 className="display-section text-white">
              Supporting Your Refrigeration Systems
            </h2>
            <p className="body text-slate-200">
              Whether commissioning a new supermarket remote chiller installation or maintaining an
              existing walk-in cold store, we provide clear engineering communication and reliable
              technical execution.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Link
              href="/services/maintenance"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-3 text-[15px] font-semibold text-[#102E3E] transition-colors hover:bg-slate-100"
            >
              <span>Discuss Maintenance Requirements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[6px] border border-white/30 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white"
            >
              About Us
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[8px] border border-white/15 bg-white/[0.05] p-5"
            >
              <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
