"use client";

import { useRef, type CSSProperties } from "react";
import { Check } from "lucide-react";

import { easeInOutCubic, easeOutCubic, mixColor, organicWobble } from "@/lib/animation";
import { cn } from "@/lib/utils";
import type { HowItWorksContent } from "@/types";

import { ClockNumber } from "../ClockNumber";
import { useClockTick } from "../stepClock";

interface ReportSceneProps {
  content: HowItWorksContent["report"];
}

/* Chart geometry in the 738 x 500 stage, in design pixels */
const CHART = { baseY: 452, height: 220, firstBarX: 48, barPitch: 52, barWidth: 32 } as const;
const TREND = { startX: 64, width: 364, lift: 22, samples: 48 } as const;

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

/**
 * Builds the trend line over the bar chart. It starts wavy and blue and settles into a
 * smooth red line through the bar tops as the report comes together.
 */
function buildTrend(chart: number[], time: number) {
  const settle = easeInOutCubic((time - 3.2) / 2.2);
  const tops = chart.map((value) => CHART.baseY - CHART.height * value - TREND.lift);
  const segments = tops.length - 1;

  let d = "";
  for (let s = 0; s <= TREND.samples; s++) {
    const f = s / TREND.samples;
    const position = f * segments;
    const index = Math.min(segments - 1, Math.floor(position));
    // Cosine easing between neighbouring bar tops gives a soft curve
    const blend = (1 - Math.cos((position - index) * Math.PI)) / 2;
    const y = tops[index] + (tops[index + 1] - tops[index]) * blend + organicWobble(f, 5, 1.7, time * 2) * (1 - settle);
    d += `${s ? "L" : "M"}${(TREND.startX + f * TREND.width).toFixed(1)} ${y.toFixed(1)}`;
  }

  return {
    d,
    color: mixColor("#4E9FD8", "#2B6CA3", settle),
    width: 2 + 1.2 * settle,
    drawn: easeOutCubic((time - 1.8) / 1.4),
  };
}

/**
 * Step 3, Report: a management report builds itself. Headline figures count up, bars grow,
 * a trend line settles and the profit and loss lines appear, then it is marked board-ready.
 * Gross profit, expenses and net profit are worked out from the data, so they always add up.
 */
export function ReportScene({ content }: ReportSceneProps) {
  const { revenue, costOfSales, operatingExpenses } = content.financials;
  const grossProfit = revenue - costOfSales;
  const netProfit = grossProfit - operatingExpenses;
  const labels = content.labels;

  const metrics = [
    { label: labels.revenue, value: revenue },
    { label: labels.expenses, value: costOfSales + operatingExpenses },
    { label: labels.netProfit, value: netProfit },
  ];

  const lines = [
    { label: labels.revenue, value: revenue },
    { label: labels.costOfSales, value: costOfSales },
    { label: labels.grossProfit, value: grossProfit },
    { label: labels.operatingExpenses, value: operatingExpenses },
    { label: labels.netProfit, value: netProfit },
  ];

  const trendRef = useRef<SVGPathElement>(null);
  useClockTick((time) => {
    const trend = buildTrend(content.chart, time);
    const path = trendRef.current;
    if (!path) return;
    path.setAttribute("d", trend.d);
    path.setAttribute("stroke", trend.color);
    path.setAttribute("stroke-width", trend.width.toFixed(2));
    path.setAttribute("stroke-dashoffset", (1 - trend.drawn).toFixed(4));
  });

  return (
    <>
      <div className="absolute top-[2.0625rem] left-9 animate-fade-in [animation-duration:500ms]">
        <p className="text-lg leading-none font-semibold text-ink">{content.title}</p>
        <p className="mt-2 text-[0.8125rem] leading-none font-medium text-muted">{content.period}</p>
      </div>

      <p
        className="absolute top-[1.625rem] left-[34.25rem] flex h-9 w-39 animate-fade-in items-center gap-2 rounded-full bg-[#E3F4EC] pl-4 text-sm font-semibold text-success"
        style={delay(5.4)}
      >
        <Check aria-hidden="true" strokeWidth={2.6} className="size-3.5" />
        {content.badge}
      </p>

      {/* Headline figures */}
      <div className="absolute top-23 left-9 grid grid-cols-3 gap-[1.375rem]">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className="flex h-18 w-52 animate-fade-in flex-col justify-center gap-2.5 rounded-[0.875rem] border border-[#E7E7EA] bg-white pl-[1.125rem]"
            style={delay(0.4 + 0.15 * index)}
          >
            <span className="text-[0.8125rem] leading-none font-medium text-muted">{metric.label}</span>
            <ClockNumber
              value={metric.value}
              prefix="$"
              suffix="M"
              start={0.5 + 0.15 * index}
              duration={1.4}
              className="text-2xl leading-none font-semibold text-ink tabular-nums"
            />
          </div>
        ))}
      </div>

      {/* Bar chart, growing from the baseline; the latest bar is highlighted */}
      <div className="absolute top-[14.5rem] left-12 flex h-[13.75rem] items-end gap-5">
        {content.chart.map((value, index) => (
          <span
            key={index}
            className={cn(
              "w-8 origin-bottom animate-grow-up rounded-[0.4375rem]",
              index === content.chart.length - 1 ? "bg-sky-deep" : "bg-[#E2E2E6]",
            )}
            style={{ height: `${value * 100}%`, ...delay(1.2 + 0.12 * index) }}
          />
        ))}
      </div>
      <span className="absolute top-[28.25rem] left-9 h-[0.09375rem] w-[27.125rem] animate-fade-in bg-line" />

      <svg aria-hidden="true" viewBox="0 0 738 500" className="pointer-events-none absolute inset-0 size-full">
        <path
          ref={trendRef}
          pathLength={1}
          fill="none"
          strokeOpacity={0.95}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 2"
          strokeDashoffset={1}
        />
      </svg>

      {/* Profit and loss lines */}
      <ul className="absolute top-52 left-[31.75rem] flex w-49 flex-col gap-[1.5625rem]">
        {lines.map((line, index) => {
          const isLast = index === lines.length - 1;
          return (
            <li key={line.label} className="animate-fade-in" style={delay(3.0 + 0.25 * index)}>
              <div className="flex justify-between text-sm leading-none">
                <span className={isLast ? "font-semibold text-ink" : "font-medium text-body"}>{line.label}</span>
                <span className="font-semibold text-ink tabular-nums">${line.value.toFixed(1)}M</span>
              </div>
              <div className="mt-1.5 h-px bg-[#E7E7EA]" />
            </li>
          );
        })}
      </ul>
    </>
  );
}
