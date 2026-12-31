import { mixColor, rem } from "@/lib/animation";
import type { HeroFlowItem } from "@/types";

import { heroIcons } from "../heroIcons";
import { CHIP } from "./geometry";

interface FlowChipProps {
  item: HeroFlowItem;
  side: "left" | "right";
  /** Vertical centre of the chip in design pixels. */
  centerY: number;
  /** 0 to 1 entrance progress; the chip fades in and slides towards the laptop. */
  entrance: number;
  /** 0 to 1 highlight: hover for sources, lit level for outcomes. */
  highlight: number;
  onPointerEnter?: () => void;
  onPointerLeave?: () => void;
}

/*
  Colours each chip blends between, from resting (highlight 0) to active (highlight 1).
  Outcome chips use a softer red border and a red tinted shadow.
*/
const COLORS = {
  border: ["#E8E8EB", "#8B000D"],
  iconBackground: ["#F3F3F4", "#F6E4E6"],
  sourceIcon: ["#5E6779", "#8B000D"],
  outcomeIcon: ["#8E8E96", "#8B000D"],
} as const;

/**
 * A pill shaped label with an icon, placed beside the laptop.
 * Position, entrance and highlight change every frame, so those are inline styles;
 * everything static is a Tailwind class.
 */
export function FlowChip({
  item,
  side,
  centerY,
  entrance,
  highlight,
  onPointerEnter,
  onPointerLeave,
}: FlowChipProps) {
  const Icon = heroIcons[item.icon];
  const isSource = side === "left";

  // Sources slide in from the left, outcomes from the right
  const slideDistance = (1 - entrance) * (isSource ? -26 : 26);
  // Outcomes stay half visible until progress lights them up
  const opacity = isSource ? entrance : entrance * (0.55 + 0.45 * highlight);

  const borderAmount = isSource ? highlight : highlight * 0.6;
  const shadow = isSource
    ? `0 0.0625rem 0.125rem rgba(11,18,36,0.04), 0 ${rem(8 + 6 * highlight)} ${rem(22 + 10 * highlight)} rgba(11,18,36,${(0.06 + 0.04 * highlight).toFixed(3)})`
    : `0 0.0625rem 0.125rem rgba(11,18,36,0.04), 0 ${rem(8 + 6 * highlight)} ${rem(22 + 8 * highlight)} rgba(139,0,13,${(0.03 + 0.09 * highlight).toFixed(3)})`;

  return (
    <div
      className="absolute h-14.5 w-59"
      style={{
        left: rem(isSource ? CHIP.leftX : CHIP.rightX),
        top: rem(centerY - CHIP.height / 2),
        opacity,
        transform: `translateX(${rem(slideDistance)})`,
      }}
    >
      <div
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className="flex h-full w-max min-w-full items-center gap-2 rounded-full border bg-white pr-4 pl-2"
        style={{ borderColor: mixColor(COLORS.border[0], COLORS.border[1], borderAmount), boxShadow: shadow }}
      >
        <span
          className="flex size-9.5 flex-none items-center justify-center rounded-full"
          style={{
            backgroundColor: mixColor(COLORS.iconBackground[0], COLORS.iconBackground[1], highlight),
            color: isSource
              ? mixColor(COLORS.sourceIcon[0], COLORS.sourceIcon[1], highlight)
              : mixColor(COLORS.outcomeIcon[0], COLORS.outcomeIcon[1], highlight),
          }}
        >
          <Icon aria-hidden="true" strokeWidth={1.7} className="size-5.5" />
        </span>
        {/* Divided by --hero-fit, so the label never drops under 12px when the hero shrinks */}
        <span className="text-[max(0.9375rem,calc(var(--text-xs)/var(--hero-fit)))] leading-[1.25] font-semibold tracking-[-0.01em] whitespace-nowrap text-ink">
          {item.label}
        </span>
      </div>
    </div>
  );
}
