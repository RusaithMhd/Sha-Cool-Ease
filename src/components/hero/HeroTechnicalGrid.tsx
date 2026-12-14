export function HeroTechnicalGrid() {
  return (
    <div
      aria-hidden="true"
      className="hero-anim-bg pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle 80px architectural grid */}
      <div className="hero-architectural-grid absolute inset-0" />

      {/* Central vertical alignment axis */}
      <div className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#D7E2E6]/55 lg:block" />

      {/* Large subtle circular construction guide behind cabinet */}
      <svg
        viewBox="0 0 1000 1000"
        className="absolute left-1/2 top-[54%] hidden h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 lg:block xl:h-[880px] xl:w-[880px]"
        fill="none"
      >
        <circle cx="500" cy="500" r="420" stroke="#D7E2E6" strokeWidth="1" opacity="0.65" />
        <circle
          cx="500"
          cy="500"
          r="310"
          stroke="#D7E2E6"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.45"
        />
        <line x1="485" y1="80" x2="515" y2="80" stroke="#9EB0B8" strokeWidth="1" />
        <line x1="500" y1="65" x2="500" y2="95" stroke="#9EB0B8" strokeWidth="1" />
      </svg>

      {/* Minimal corner brackets */}
      <div className="absolute left-6 top-6 hidden h-4 w-4 border-l border-t border-[#B9C9D0] lg:block" />
      <div className="absolute right-6 top-6 hidden h-4 w-4 border-r border-t border-[#B9C9D0] lg:block" />

      {/* Restrained IBM Plex Mono edge microcopy */}
      <span className="tech-label absolute left-8 top-8 hidden text-[#60747D] lg:block">
        [ 01 / REMOTE REFRIGERATION ]
      </span>
      <span className="tech-label absolute right-8 top-8 hidden text-[#60747D] lg:block">
        [ UK / ENGINEERING ]
      </span>
      <span className="tech-label absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 origin-right text-[#60747D]/80 xl:block">
        [ PRECISION ENGINEERING ]
      </span>
    </div>
  );
}
