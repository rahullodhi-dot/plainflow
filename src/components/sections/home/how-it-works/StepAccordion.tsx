import { cn } from "@/lib/utils";
import type { HowItWorksStep } from "@/types";

interface StepAccordionProps {
  steps: HowItWorksStep[];
  active: number;
  onSelect: (index: number) => void;
}

/**
 * Desktop list of the three steps. The active step opens into a white card with its
 * description and a red bar that fills over the length of the step.
 */
export function StepAccordion({ steps, active, onSelect }: StepAccordionProps) {
  return (
    <div>
      {steps.map((step, index) => {
        const isActive = index === active;
        return (
          <div
            key={step.number}
            className={cn(
              "relative mb-2 rounded-[1.25rem] border px-6 transition-[background,box-shadow,border-color] duration-600 ease-out-expo",
              isActive
                ? "border-[#E7E7EA] bg-[linear-gradient(165deg,#FFFFFF_0%,#F8F8F9_100%)] shadow-[0_1.125rem_2.5rem_rgba(11,18,36,0.07),0_0.125rem_0.375rem_rgba(11,18,36,0.03)]"
                : "border-transparent",
            )}
          >
            <button
              type="button"
              aria-expanded={isActive}
              onClick={() => onSelect(index)}
              className="flex w-full cursor-pointer items-baseline gap-4.5 pt-5.5 pb-4.5 text-left"
            >
              <span
                className={cn(
                  "flex-none text-[0.8125rem] font-semibold tracking-[0.08em] transition-colors duration-600 ease-out-expo",
                  isActive ? "text-brand" : "text-white/45",
                )}
              >
                {step.number}
              </span>
              <span
                className={cn(
                  "font-display leading-[1.2] font-semibold tracking-[-0.01em] transition-[color,font-size] duration-600 ease-out-expo",
                  isActive ? "text-[1.375rem] text-ink" : "text-lg text-white/60",
                )}
              >
                {step.title}
              </span>
            </button>

            {/* Description opens smoothly by animating the grid row from 0fr to 1fr */}
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-800 ease-out-expo",
                isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <p
                  className={cn(
                    "pb-5.5 pl-[2.5625rem] text-base leading-[1.6] text-body transition-opacity duration-800 ease-out-expo",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                >
                  {step.description}
                </p>
              </div>
            </div>

            {isActive ? (
              <div aria-hidden="true" className="relative mb-5.5 h-[0.1875rem] overflow-hidden rounded-[0.1875rem] bg-[#E9E9EC]">
                <div className="absolute inset-0 origin-left animate-step-progress bg-brand" />
              </div>
            ) : (
              <div aria-hidden="true" className="h-px bg-white/14" />
            )}
          </div>
        );
      })}
    </div>
  );
}
