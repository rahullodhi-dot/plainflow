/** Line drawing of a PDF guide. Decorative, shown on the featured card of the Resources menu. */
export function GuideOutline({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 150"
      fill="none"
      strokeWidth={1.5}
      className={className}
    >
      <rect x={1} y={1} width={112} height={146} rx={8} className="stroke-white/90" />
      <path d="M18 1V147" className="stroke-white/50" />
      <path d="M34 34H94M34 50H80" strokeWidth={6} className="stroke-white/85" />
      <path d="M34 112H94M34 124H72" className="stroke-white/50" />
    </svg>
  );
}
