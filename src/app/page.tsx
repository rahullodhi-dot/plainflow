import type { Metadata } from "next";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { Hero } from "@/components/sections/home/Hero";
import { HomeStickyHeader } from "@/components/sections/home/HomeStickyHeader";
import { HomeFounderAbout } from "@/components/sections/home/HomeFounderAbout";
// Case studies are off the homepage for now (team decision). To bring them back, uncomment
// this import and <HomeCaseStudies /> below.
// import { HomeCaseStudies } from "@/components/sections/home/HomeCaseStudies";
import { HomeFaq } from "@/components/sections/home/HomeFaq";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { HomeScrollStage } from "@/components/sections/home/scroll-zoom/HomeScrollStage";
import { FounderVideo } from "@/components/shared/FounderVideo";
import { WhyPlainflow } from "@/components/sections/home/WhyPlainflow";
import { homeFounderAboutContent } from "@/data/home";

export const metadata: Metadata = {
  title: { absolute: "Plainflow | AI consolidation and reporting for multi-entity groups" },
  description:
    "AI agents that consolidate, reconcile and report across your ERPs and entities, inside your own cloud. For PE-backed, post-acquisition and multi-entity groups.",
};

/**
 * Homepage.
 *
 * Phones and tablets: a normal sticky header above stacked sections.
 * Desktop: like the prototype, the header sits inside the hero and the two zoom together
 * into How it works as the visitor scrolls (see HomeScrollStage).
 */
export default function HomePage() {
  return (
    <>
      <Header className="lg:hidden" />
      <main id="main-content">
        <HomeScrollStage
          hero={
            <>
              <Header variant="overlay" className="hidden lg:block" />
              <Hero />
            </>
          }
          howItWorks={<HowItWorks bare />}
        />
        <HomeStickyHeader />
        {/*
          Order follows Homepage Copy v2, except How it works stays straight after the hero:
          the desktop scroll zoom lands on it. The name band moved to About, and the founder
          bio to his own page (/about/naveen-agnihotri).
        */}
        <WhyPlainflow />
        {/* <HomeCaseStudies /> */}
        <FounderVideo />
        <HomeFounderAbout content={homeFounderAboutContent} />
        <HomeFaq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
