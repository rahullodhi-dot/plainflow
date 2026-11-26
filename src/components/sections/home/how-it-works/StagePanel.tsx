import type { ReactNode } from "react";

import { fillTemplate } from "@/lib/format";
import type { HowItWorksContent } from "@/types";

interface StagePanelProps {
  content: HowItWorksContent;
  step: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  /** The animated scene for the current step. */
  children: ReactNode;
}

/**
 * The glassy panel on the right of the desktop section: the animated scene on top and a
 * control bar below with a play/pause button, a progress ring and the step caption.
 */
export function StagePanel({ content, step, isPlaying, onTogglePlay, children }: StagePanelProps) {
  const current = content.steps[step];

  return (
    <div className="rounded-[2.125rem] border border-white/28 bg-[linear-gradient(160deg,rgba(255,255,255,0.22),rgba(255,255,255,0.06))] p-[0.5625rem] shadow-[0_3.125rem_5.625rem_-1.875rem_rgba(0,0,0,0.7),0_0_0_0.0625rem_rgba(255,255,255,0.06)] backdrop-blur-md">
      {/* data-zoom-target: the homepage scroll zoom lands the hero laptop screen exactly here */}
      <div
        data-zoom-target
        className={
          "relative w-[46.25rem] overflow-hidden rounded-[1.625rem] border border-[#E7E7EA] shadow-[0_0.875rem_2.125rem_rgba(11,18,36,0.06)] " +
          // Soft red and blue light, a faint blue dot grid, on a white to grey base
          "bg-[radial-gradient(32.5rem_16.25rem_at_0%_0%,rgba(174,16,21,0.05),rgba(174,16,21,0)_70%),radial-gradient(35rem_18.75rem_at_100%_100%,rgba(78,159,216,0.1),rgba(78,159,216,0)_70%),radial-gradient(rgba(78,159,216,0.34)_1px,rgba(11,18,36,0)_1.3px),linear-gradient(165deg,#FFFFFF_0%,#F8F8F9_100%)] " +
          "bg-size-[auto,auto,1.5rem_1.5rem,auto]"
        }
      >
        {/* Thin coloured highlight along the top edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,rgba(255,255,255,0),rgba(174,16,21,0.45),rgba(78,159,216,0.45),rgba(255,255,255,0))]"
        />

        {/* key restarts every CSS animation in the scene when the step changes */}
        <div
          key={step}
          role="img"
          aria-label={fillTemplate(content.controls.stageLabel, { step: current.title })}
          className="relative h-[31.25rem] w-[46.125rem] animate-step-scene motion-reduce:animate-none"
        >
          {children}
        </div>

        <div className="flex h-14 items-center gap-3.5 border-t border-sky-soft/60 px-4">
          <span className="relative -my-1.5 flex size-11 flex-none items-center justify-center">
            {/* Ring fills over the length of the step */}
            <svg aria-hidden="true" viewBox="0 0 44 44" className="absolute inset-0 -rotate-90">
              <circle cx="22" cy="22" r="20" fill="none" stroke="#E7E7EA" strokeWidth="2.5" />
              <circle
                key={step}
                cx="22"
                cy="22"
                r="20"
                fill="none"
                stroke="#8B000D"
                strokeWidth="2.5"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                className="animate-step-ring"
              />
            </svg>
            <button
              type="button"
              aria-label={isPlaying ? content.controls.pause : content.controls.play}
              onClick={onTogglePlay}
              className="relative flex size-8.5 cursor-pointer items-center justify-center rounded-full bg-white text-ink"
            >
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
                {isPlaying ? (
                  <>
                    <rect x="2" y="1" width="3" height="10" rx="1" />
                    <rect x="7" y="1" width="3" height="10" rx="1" />
                  </>
                ) : (
                  <path d="M3 1.5v9l7.5-4.5z" />
                )}
              </svg>
            </button>
          </span>

          <span className="flex-1 text-sm leading-[1.35] text-muted">{current.caption}</span>
          <span className="flex-none rounded-full bg-surface-strong px-2.5 py-1 text-xs font-semibold text-[#4A4A52]">
            {content.panelBadge}
          </span>
        </div>
      </div>
    </div>
  );
}
