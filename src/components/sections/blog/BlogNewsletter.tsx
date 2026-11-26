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
    <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-[#E7E7EA] bg-gradient-to-b from-[#F7F7F8] to-[#F1F1F3] p-8 sm:p-12 lg:p-14">
            {/* Ambient Red Glow in corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full bg-brand/5 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_32.5rem] lg:gap-16">
              {/* Left Column: Heading & Description */}
              <div>
                <Eyebrow dashes="start" dashClassName="bg-sky" className="text-sky-dark">
                  {eyebrow}
                </Eyebrow>

                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-[2.125rem]">
                  {title}
                </h2>

                <p className="mt-3.5 max-w-[30rem] font-sans text-sm leading-relaxed text-[#4A4A52] sm:text-base">
                  {description}
                </p>
              </div>

              {/* Right Column: Interactive Subscription Form */}
              <div>
                {isSubscribed ? (
                  <div className="flex items-center gap-3 rounded-2xl bg-white/80 p-5 font-sans text-sm font-semibold text-success shadow-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-white">
                      <Check className="h-4 w-4 stroke-[3]" />
                    </span>
                    <span>{successMessage}</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-3 sm:flex-row">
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
                        className="h-12 flex-1 rounded-full border border-[#DCDCE0] bg-white px-5 font-sans text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
                      />
                      <button
                        type="submit"
                        className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-brand px-6 font-sans text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-hover hover:-translate-y-0.5"
                      >
                        {buttonLabel}
                      </button>
                    </div>
                    <p className="mt-3 pl-3 font-sans text-xs text-muted">{privacyNote}</p>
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
