// Vertical position of each source circle, top to bottom
const sourceRows = [12, 44, 76, 106];

// Bars inside the report box: left edge and height
const reportBars = [
  { x: 262, height: 12 },
  { x: 280, height: 24 },
  { x: 298, height: 18 },
  { x: 314, height: 28 },
];

/**
 * Line drawing of four sources flowing into one report. Decorative, shown on the
 * featured card of the Case studies menu.
 */
export function ConsolidationFlow({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 344 118" fill="none" className={className}>
      <g className="stroke-white/45" strokeWidth={1.25}>
        {sourceRows.map((y) => (
          <path key={y} d={`M21 ${y}C120 ${y} 150 58 244 58`} />
        ))}
      </g>
      <g className="stroke-white/90" strokeWidth={1.5}>
        {sourceRows.map((y) => (
          <circle key={y} cx={14} cy={y} r={7} />
        ))}
        <rect x={246} y={28} width={90} height={60} rx={10} />
      </g>
      <g className="fill-white/90">
        {reportBars.map(({ x, height }) => (
          <rect key={x} x={x} y={72 - height} width={5} height={height} />
        ))}
      </g>
    </svg>
  );
}
