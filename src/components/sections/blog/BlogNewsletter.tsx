"use client";

import { useState } from "react";
import { Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { BlogPageContent } from "@/types";

interface BlogNewsletterProps {
  newsletter: BlogPageContent["newsletter"];
}

export function BlogNewsletter({ newsletter }: BlogNewsletterProps) {
  const { eyebrow, title, description, privacyNote, buttonLabel, successMessage } = newsletter;
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <section className="bg-white pb-16 lg:pb-28">
      <div className="mx-auto max-w-[60rem] lg:max-w-[90rem] px-5 sm:px-10 lg:px-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.5rem] lg:rounded-[1.75rem] bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] p-[1.75rem_1.375rem] sm:p-10 lg:py-14 lg:px-16 shadow-[inset_0_0_0_1px_#E7E7EA]">
            {/* Ambient Red Glow in corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-[22.5rem] w-[22.5rem] rounded-full bg-brand/[0.07] blur-[60px]"
            />

            <div className="relative grid grid-cols-1 items-center gap-[1.125rem] lg:grid-cols-[minmax(0,1fr)_32.5rem] lg:gap-16">
              {/* Left Column: Heading & Description */}
              <div>
                <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                  {eyebrow}
                </Eyebrow>

                <h2 className="mt-3 lg:mt-4 font-display text-2xl font-semibold leading-[1.3] tracking-tight text-ink lg:text-[2.125rem] lg:leading-[1.25]">
                  {title}
                </h2>

                <p className="mt-2.5 lg:mt-3.5 max-w-[30rem] font-sans text-[0.9375rem] lg:text-base leading-[1.6] text-[#4A4A52]">
                  {description}
                </p>
              </div>

              {/* Right Column: Interactive Subscription Form */}
              <div>
                {isSubscribed ? (
                  <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-5 font-sans text-base font-semibold text-success shadow-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-white">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span>{successMessage}</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <label htmlFor="newsletter-email" className="sr-only">
                        Work email
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        required
                        placeholder="Work email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-[3.25rem] flex-1 rounded-full border-0 bg-white px-5 font-sans text-base lg:text-[0.9375rem] text-ink shadow-[inset_0_0_0_1px_#D4D4D8] lg:shadow-[inset_0_0_0_1px_#DCDCE0] placeholder:text-[#8E8E96] focus:outline-none focus:shadow-[inset_0_0_0_1.5px_#8B000D,0_0_0_5px_rgba(139,0,13,0.10)]"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-[3.25rem] shrink-0 items-center justify-center rounded-[0.875rem] lg:rounded-full bg-brand px-6 lg:px-[1.625rem] font-sans text-base lg:text-[0.9375rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(179,18,30,0.75)] lg:shadow-[0_18px_36px_-14px_rgba(179,18,30,0.75)] transition-all hover:bg-brand-hover hover:-translate-y-0.5"
                      >
                        {buttonLabel}
                      </button>
                    </div>
                    <p className="hidden lg:block mt-3 pl-[1.375rem] font-sans text-[0.8125rem] text-muted">{privacyNote}</p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
