import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AdvisoryBand } from "@/components/sections/home/AdvisoryBand";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { Hero } from "@/components/sections/home/Hero";
import { HomeFaq } from "@/components/sections/home/HomeFaq";
import { HomeIntro } from "@/components/sections/home/HomeIntro";
import { HomeQuote } from "@/components/sections/home/HomeQuote";
import { HomeResults } from "@/components/sections/home/HomeResults";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { FounderVideo } from "@/components/shared/FounderVideo";
import { WhyPlainflow } from "@/components/sections/home/WhyPlainflow";

export const metadata: Metadata = {
  // Search engines treat this address as the real one, whatever host served the page
  alternates: { canonical: "/" },
  title: { absolute: "Plainflow | AI consolidation and reporting for multi-entity groups" },
  description:
    "AI agents that consolidate, reconcile and report across your ERPs and entities, inside your own cloud. For PE-backed, post-acquisition and multi-entity groups.",
};

/**
 * Homepage. The order of the sections was set by the team: hero with the security strip,
 * what we do, how it works, three customer results, why Plainflow, one quote, the founder, five questions,
 * the advisory firm banner and the closing call to action.
 */
export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <HomeIntro />
        <HowItWorks />
        <HomeResults />
        <WhyPlainflow />
        <HomeQuote />
        <FounderVideo />
        <HomeFaq />
        <AdvisoryBand />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
