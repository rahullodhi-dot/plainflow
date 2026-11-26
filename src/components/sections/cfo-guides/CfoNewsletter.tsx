"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CfoGuidesPageContent } from "@/types";

interface CfoNewsletterProps {
  newsletter: CfoGuidesPageContent["newsletter"];
}

/**
 * CFO Newsletter subscription card ("The Plainflow Dispatch").
 *
 * Sourced directly from CFOGuides.dc.html:
 * Features a dual-column layout on desktop with subtle radial glow,
 * email form with inline submit, and instant confirmation state.
 */
export function CfoNewsletter({ newsletter }: CfoNewsletterProps) {
  const { eyebrow, title, description, privacyNote, buttonLabel } = newsletter;
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubscribed(true);
  };

  return (
    <section className="bg-white px-5 pt-0 pb-20 sm:px-8 sm:pb-24 lg:px-20 lg:pb-28">
      <div className="mx-auto max-w-[90rem]">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E7E7EA] bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] p-8 shadow-inner sm:p-12 lg:p-16">
            {/* Subtle red corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-80 w-80 rounded-full bg-brand/10 blur-3xl"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_30rem] lg:gap-16">
              {/* Left Column: Heading & Description */}
              <div>
                <Eyebrow dashes="start">{eyebrow}</Eyebrow>

                <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.25rem] lg:leading-[1.2]">
                  {title}
                </h2>

                <p className="mt-3.5 max-w-[32rem] font-sans text-base leading-relaxed text-[#4A4A52]">
                  {description}
                </p>
              </div>

              {/* Right Column: Form */}
              <div>
                {!isSubscribed ? (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="h-13 w-full rounded-full border border-sky-soft/80 bg-white px-5 text-sm text-ink shadow-xs focus:border-brand focus:outline-none sm:flex-1"
                      />
                      <button
                        type="submit"
                        className="flex h-13 cursor-pointer items-center justify-center rounded-full bg-brand px-7 font-sans text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-bright"
                      >
                        {buttonLabel}
                      </button>
                    </div>

                    <p className="font-sans text-xs text-[#6B6B74]">
                      {privacyNote}
                    </p>
                  </form>
                ) : (
                  <div className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-success text-white">
                      <Check className="h-5 w-5 stroke-[3]" />
                    </span>
                    <div>
                      <p className="font-sans text-sm font-semibold text-ink">
                        You’re on the list!
                      </p>
                      <p className="text-xs text-body">
                        Watch your inbox for the next Plainflow Dispatch.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
