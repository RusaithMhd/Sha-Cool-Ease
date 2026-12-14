import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroTechnicalGrid } from "@/components/hero/HeroTechnicalGrid";
import { HeroProduct } from "@/components/hero/HeroProduct";

const HERO_DIVISIONS = [
  {
    number: "01",
    title: "REMOTE CHILLERS",
    href: "/remote-chillers",
  },
  {
    number: "02",
    title: "COLD ROOMS",
    href: "/cold-rooms",
  },
  {
    number: "03",
    title: "ENGINEERING",
    href: "/engineering",
  },
] as const;

export function HeroSection() {
  return (
    <section
      aria-label="SHA CoolEase LTD Engineering Below Zero"
      className="relative isolate flex flex-col justify-between overflow-hidden border-b border-[#DCE5E8] bg-pure lg:min-h-[calc(100svh-111px)]"
    >
      {/* Layer 1 & 2: Clean derived studio environment masked into pure white */}
      <div
        aria-hidden="true"
        className="hero-anim-bg pointer-events-none absolute inset-0"
      >
        <Image
          src="/assets/logo/hero/studio-background-clean.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0.88) 32%, rgba(247,249,250,0.45) 72%, rgba(247,249,250,0.92) 100%)",
          }}
        />
      </div>

      {/* Layer 3: Subtle technical construction grid & microcopy */}
      <HeroTechnicalGrid />

      {/* Main layered composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 pt-6 pb-5 sm:px-8 lg:px-12 lg:pt-5 lg:pb-4">
        {/* Technical Eyebrow */}
        <p className="hero-anim-bg text-center font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#60747D] sm:text-xs">
          COMMERCIAL &amp; INDUSTRIAL REFRIGERATION / UK
        </p>

        {/* Layer 4: Oversized Mixed-Weight Display Headline */}
        <h1 className="mt-2 text-center select-none lg:mt-1.5">
          <span
            className="hero-anim-bold block font-display font-extrabold uppercase text-[#14232B]"
            style={{
              fontSize: "clamp(2.35rem, min(7vw, 10.5vh), 7.25rem)",
              letterSpacing: "-0.055em",
              lineHeight: 0.92,
            }}
          >
            ENGINEERING
          </span>
          <span
            className="hero-anim-slim block font-display font-extralight uppercase text-[#104A5A]"
            style={{
              fontSize: "clamp(2.65rem, min(7.9vw, 11.8vh), 8.25rem)",
              letterSpacing: "-0.04em",
              lineHeight: 0.94,
            }}
          >
            BELOW ZERO.
          </span>
        </h1>

        {/* Layer 5: Foreground Transparent Remote Chiller (controlled overlap on lower BELOW ZERO. edge) */}
        <div className="relative z-20 mt-4 w-full sm:mt-4 lg:-mt-3 xl:-mt-5">
          <HeroProduct />
        </div>

        {/* Supporting Copy & Primary / Secondary CTAs */}
        <div className="hero-anim-actions relative z-20 mx-auto mt-5 flex max-w-3xl flex-col items-center text-center lg:mt-3">
          <p className="text-base font-semibold tracking-[-0.01em] text-[#14232B] sm:text-lg">
            Remote Chillers. Cold Rooms. Precision Engineering.
          </p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#52656E] sm:text-[15px]">
            Complete refrigeration solutions engineered for commercial and industrial businesses
            across the United Kingdom.
          </p>

          <div className="mt-4 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="#core-solutions"
              className="hero-cta-sweep group relative inline-flex min-h-[48px] items-center justify-between overflow-hidden rounded-[4px] bg-[#104A5A] font-display text-[14px] font-bold uppercase tracking-[0.06em] text-white shadow-sm transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#0D3C49] hover:shadow-md active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#104A5A] sm:justify-center"
            >
              <span className="px-6 py-3">Explore Solutions</span>
              <span className="flex h-[48px] w-12 shrink-0 items-center justify-center border-l border-white/15 bg-black/10">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              href="/request-a-quote"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[4px] border border-[#104A5A] bg-pure/90 px-6 py-3 font-display text-[14px] font-bold uppercase tracking-[0.06em] text-[#104A5A] transition-colors duration-250 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#104A5A] hover:text-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#104A5A]"
            >
              <span>Request a Quote</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Layer 8: Bottom Three-Column Solution Navigation */}
      <div className="relative z-20 border-t border-[#DCE5E8] bg-[#F7F9FA]/85 backdrop-blur-sm">
        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 divide-y divide-[#DCE5E8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HERO_DIVISIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative flex min-h-[56px] items-center justify-between px-5 py-3.5 transition-colors hover:bg-pure sm:px-6 lg:px-8"
            >
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium text-[#60747D] transition-colors group-hover:text-[#104A5A]">
                  {item.number} /
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-[0.08em] text-[#14232B] transition-colors group-hover:text-[#104A5A] sm:text-[13px]">
                  {item.title}
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 text-[#60747D] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#104A5A]"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#104A5A] transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
