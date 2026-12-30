"use client";

import { useRef } from "react";
import { Check } from "lucide-react";

import { PlainflowMark } from "@/components/ui/PlainflowMark";
import { easeOutCubic, mixColor, organicWobble, smootherStep } from "@/lib/animation";
import { fillTemplate } from "@/lib/format";
import type { HowItWorksContent } from "@/types";

import { useClockTick } from "../stepClock";

interface ConnectSceneProps {
  content: HowItWorksContent["connect"];
}

/*
  Scene geometry in the 738 x 500 stage, in design pixels.
  Source chips sit on the left; their lines run into the Plainflow mark on the right.
*/
const CHIP = { x: 36, firstY: 70, pitch: 84, width: 214, height: 46 } as const;
const MARK = { centerX: 600, centerY: 250, size: 156 } as const;
const LINE = {
  startX: CHIP.x + CHIP.width + 2,
  endX: MARK.centerX - MARK.size / 2,
  samples: 44,
  /** Lines per source chip */
  perSource: 2,
} as const;
const LINE_COLORS = ["#2F4FD0", "#4E9FD8", "#4E9FD8", "#4E9FD8", "#5B6472", "#6B7385"];

/** Second at which source `index` shows as connected. */
const connectedAt = (index: number) => 1.8 + 0.5 * index;

/** Builds one wobbling line for this moment, plus the position of its travelling dot. */
function buildLine(k: number, time: number) {
  const source = Math.floor(k / LINE.perSource);
  const lane = k % LINE.perSource;
  const startY = CHIP.firstY + CHIP.pitch * source + CHIP.height / 2 + (lane ? 5 : -5);
  const endY = MARK.centerY + (k - 3.5) * 9;
  // The lines calm down once every source is connected
  const calm = easeOutCubic((time - 3.4) / 1.2);

  const points: [number, number][] = [];
  for (let s = 0; s <= LINE.samples; s++) {
    const f = s / LINE.samples;
    points.push([
      LINE.startX + (LINE.endX - LINE.startX) * f,
      startY + (endY - startY) * smootherStep(f) + organicWobble(f, k, 1.15 * (1 - 0.55 * calm), time * 2),
    ]);
  }

  const d = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const drawn = easeOutCubic((time - (0.5 + 0.5 * source + 0.1 * lane)) / 1.1);

  // Dot position along the line, once it has finished drawing. The double modulo keeps
  // the fraction between 0 and 1 even if time is ever slightly negative.
  const along = ((((time * 0.22 + k * 0.17) % 1) + 1) % 1) * LINE.samples;
  const i = Math.max(0, Math.min(LINE.samples - 1, Math.floor(along)));
  const rest = along - i;
  const dot = [points[i][0] + (points[i + 1][0] - points[i][0]) * rest, points[i][1] + (points[i + 1][1] - points[i][1]) * rest];

  return { d, drawn, dot };
}

/**
 * Step 1, Connect: data sources appear, tangled lines draw from each one into the
 * Plainflow mark, and each source gets a green tick as it connects.
 * Chips and ticks animate with CSS; the lines and the live count use the step clock.
 */
export function ConnectScene({ content }: ConnectSceneProps) {
  const sources = content.sources;
  const lineCount = sources.length * LINE.perSource;

  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const markBoxRef = useRef<HTMLDivElement>(null);
  const markLitRef = useRef<SVGGElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const shownCount = useRef(-1);

  useClockTick((time) => {
    for (let k = 0; k < lineCount; k++) {
      const { d, drawn, dot } = buildLine(k, time);
      const path = pathRefs.current[k];
      path?.setAttribute("d", d);
      path?.setAttribute("stroke-dashoffset", (1 - drawn).toFixed(4));

      const circle = dotRefs.current[k];
      circle?.setAttribute("cx", dot[0].toFixed(1));
      circle?.setAttribute("cy", dot[1].toFixed(1));
      circle?.setAttribute("opacity", drawn >= 1 ? "0.95" : "0");
    }

    // The count and the mark only change when another source connects
    const connected = sources.filter((_, index) => time > connectedAt(index) + 0.07).length;
    if (connected === shownCount.current) return;
    shownCount.current = connected;

    const lit = connected / sources.length;
    if (markBoxRef.current) markBoxRef.current.style.borderColor = mixColor("#E4E4E7", "#D9A3AA", lit);
    if (markLitRef.current) markLitRef.current.style.opacity = String(lit);

    const status = statusRef.current;
    const text = status?.firstChild;
    if (status && text) {
      text.nodeValue = fillTemplate(content.progress, { done: connected, total: sources.length });
      status.classList.toggle("text-success", connected === sources.length);
      status.classList.toggle("text-muted", connected !== sources.length);
    }
  });

  return (
    <>
      {/* Source chips */}
      <ul className="absolute top-[4.375rem] left-9 flex flex-col gap-[2.375rem]">
        {sources.map((source, index) => (
          <li
            key={source}
            className="flex h-11.5 w-[13.375rem] animate-fade-in items-center gap-3 rounded-full border border-line bg-white pr-3.5 pl-3"
            style={{ animationDelay: `${0.12 * index}s` }}
          >
            <span className="flex size-7 flex-none items-center justify-center rounded-full bg-[#F3F3F4]">
              <span className="size-2 rounded-full bg-[#5E6779]" />
            </span>
            <span className="text-[0.9375rem] font-semibold whitespace-nowrap text-ink">{source}</span>
            <span
              role="img"
              aria-label={content.connectedLabel}
              className="ml-auto flex size-5 flex-none animate-fade-in items-center justify-center rounded-full bg-success text-white [animation-duration:350ms]"
              style={{ animationDelay: `${connectedAt(index)}s` }}
            >
              <Check aria-hidden="true" strokeWidth={3} className="size-3" />
            </span>
          </li>
        ))}
      </ul>

      {/* Lines and travelling dots, drawn by the clock */}
      <svg aria-hidden="true" viewBox="0 0 738 500" className="pointer-events-none absolute inset-0 size-full">
        {Array.from({ length: lineCount }, (_, k) => (
          <path
            key={k}
            ref={(element) => {
              pathRefs.current[k] = element;
            }}
            pathLength={1}
            fill="none"
            stroke={LINE_COLORS[k % LINE_COLORS.length]}
            strokeWidth={1.8}
            strokeOpacity={0.9}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 2"
            strokeDashoffset={1}
          />
        ))}
        {Array.from({ length: lineCount }, (_, k) => (
          <circle
            key={k}
            ref={(element) => {
              dotRefs.current[k] = element;
            }}
            r={2.8}
            fill={LINE_COLORS[k % LINE_COLORS.length]}
            opacity={0}
          />
        ))}
      </svg>

      {/* Plainflow mark: grey, turning brand red as sources connect */}
      <div
        ref={markBoxRef}
        className="absolute top-[10.75rem] left-[32.625rem] flex size-39 items-center justify-center rounded-[2.125rem] border border-line bg-white transition-colors duration-300"
      >
        <svg aria-hidden="true" viewBox="0 0 173 173" className="-mt-1 size-16">
          <PlainflowMark className="fill-[#DCCFD1]" />
          <g ref={markLitRef} className="opacity-0 transition-opacity duration-300">
            <PlainflowMark className="fill-brand" />
          </g>
        </svg>
      </div>

      <p
        ref={statusRef}
        className="absolute top-[21.875rem] left-[37.5rem] -translate-x-1/2 text-sm leading-none font-semibold whitespace-nowrap text-muted"
      >
        {fillTemplate(content.progress, { done: 0, total: sources.length })}
      </p>
    </>
  );
}
