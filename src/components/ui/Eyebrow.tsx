import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface EyebrowProps {
  children: ReactNode;
  /** Short blue dashes before the text, or on both sides. */
  dashes?: "none" | "start" | "both";
  /** Extra classes for the dashes, for example to hide them on small screens. */
  dashClassName?: string;
  className?: string;
}

/**
 * Small uppercase monospace label shown above section headings.
 * Used across the whole site, so spacing and colour live here in one place.
 */
export function Eyebrow({ children, dashes = "none", dashClassName, className }: EyebrowProps) {
  const dash = (
    <span aria-hidden="true" className={cn("h-[0.09375rem] w-7 flex-none bg-sky", dashClassName)} />
  );

  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] text-sky-deep uppercase lg:gap-3.5",
        className,
      )}
    >
      {dashes !== "none" && dash}
      <span>{children}</span>
      {dashes === "both" && dash}
    </p>
  );
}
