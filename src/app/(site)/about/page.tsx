import type { Metadata } from "next";

import { AboutCta } from "@/components/sections/about/AboutCta";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutName } from "@/components/sections/about/AboutName";
import { AboutPrinciples } from "@/components/sections/about/AboutPrinciples";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { AboutTeam } from "@/components/sections/about/AboutTeam";
import { aboutContent } from "@/data/about";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/about" },
  title: aboutContent.metadata.title,
  description: aboutContent.metadata.description,
};

/**
 * About Us Page (/about).
 * Built with full adherence to Plainflow brand language and design system:
 * 1. Hero with clarity proposition & 3 key multi-entity metrics.
 * 2. Origin story & Founder's statement from Naveen Agnihotri.
 * 2b. "Plain first. Then flow." band explaining the name.
 * 3. 4 Core Operating Principles (Preserve Systems, Auditability, Task AI, Enterprise Reliability).
 * 4. Leadership & Practice Team showcase.
 * 5. High-impact Closing CTA banner.
 */
export default function AboutPage() {
  return (
    <>
      <AboutHero hero={aboutContent.hero} />
      <AboutStory story={aboutContent.story} />
      <AboutName content={aboutContent.name} />
      <AboutPrinciples principles={aboutContent.principles} />
      <AboutTeam team={aboutContent.team} />
      <AboutCta cta={aboutContent.cta} />
    </>
  );
}
