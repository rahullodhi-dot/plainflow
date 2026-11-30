import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { FounderVideo } from "@/components/sections/home/FounderVideo";
import { Hero } from "@/components/sections/home/Hero";
import { HomeStickyHeader } from "@/components/sections/home/HomeStickyHeader";
import { HomeCaseStudies } from "@/components/sections/home/HomeCaseStudies";
import { HomeFaq } from "@/components/sections/home/HomeFaq";
import { HowItWorks } from "@/components/sections/home/how-it-works/HowItWorks";
import { HomeScrollStage } from "@/components/sections/home/scroll-zoom/HomeScrollStage";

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
        <FounderVideo />
        <HomeCaseStudies />
        <HomeFaq />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
