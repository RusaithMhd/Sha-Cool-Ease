"use client";

interface RefrigerantFlowProps {
  activeStage: string;
  isAnimating?: boolean;
}

const NODE_STYLES = {
  compressor: { x: 76, y: 194, w: 160, h: 84, title: "Compressor" },
  condenser: { x: 322, y: 46, w: 160, h: 84, title: "Condenser" },
  expansion: { x: 564, y: 194, w: 160, h: 84, title: "Expansion" },
  evaporator: { x: 322, y: 342, w: 160, h: 84, title: "Evaporator" },
} as const;

export function RefrigerantFlow({ activeStage, isAnimating = false }: RefrigerantFlowProps) {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 470" role="img" aria-labelledby="cycle-diagram-title cycle-diagram-desc">
      <title id="cycle-diagram-title">Vapour compression refrigeration cycle</title>
      <desc id="cycle-diagram-desc">Refrigerant is compressed, rejects heat in the condenser, expands, then absorbs heat in the evaporator before returning to the compressor.</desc>
      <defs>
        <marker id="cycle-arrow-vapour" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--brand-industrial-blue)" /></marker>
        <marker id="cycle-arrow-liquid" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--brand-ice-cyan)" /></marker>
        <marker id="cycle-arrow-return" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--text-steel)" /></marker>
      </defs>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" className={isAnimating ? "cycle-flow" : undefined}>
        <path d="M236 218 C286 205 279 136 339 112" stroke="var(--brand-industrial-blue)" markerEnd="url(#cycle-arrow-vapour)" />
        <path d="M480 88 C540 88 518 207 574 218" stroke="var(--brand-ice-cyan)" markerEnd="url(#cycle-arrow-liquid)" />
        <path d="M644 278 C644 326 527 328 465 370" stroke="var(--text-steel)" markerEnd="url(#cycle-arrow-return)" />
        <path d="M322 370 C255 370 270 266 156 278" stroke="var(--text-steel)" strokeDasharray="7 7" markerEnd="url(#cycle-arrow-return)" />
      </g>

      {Object.entries(NODE_STYLES).map(([id, node]) => {
        const selected = id === activeStage;
        return (
          <g key={id}>
            <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="2" fill={selected ? "var(--bg-carbon)" : "var(--bg-charcoal)"} stroke={selected ? "var(--brand-ice-cyan)" : "var(--border-strong)"} strokeWidth={selected ? "2" : "1"} />
            <path d={`M${node.x + 14} ${node.y + 16}h18M${node.x + 14} ${node.y + 23}h18`} stroke={selected ? "var(--brand-ice-cyan)" : "var(--text-dim)"} strokeWidth="2" />
            <text x={node.x + 14} y={node.y + 55} fill="var(--text-ice)" fontSize="21" fontFamily="Arial, sans-serif" fontWeight="600">{node.title}</text>
          </g>
        );
      })}

      <style jsx>{`
        .cycle-flow path { stroke-dasharray: 10 8; animation: cycle-flow 1.2s linear infinite; }
        @keyframes cycle-flow { to { stroke-dashoffset: -36; } }
        @media (prefers-reduced-motion: reduce) { .cycle-flow path { animation: none; } }
      `}</style>
    </svg>
  );
}
