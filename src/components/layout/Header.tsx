import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Navigation } from "./Navigation";

interface HeaderProps {
  /**
   * "sticky" (default): stays at the top with a light blurred background.
   * "overlay": sits on top of the homepage hero with no background, so the hero wave lines
   * show through, and scrolls and zooms away with the hero like in the prototype.
   */
  variant?: "sticky" | "overlay";
  className?: string;
}

/**
 * Site header.
 *
 * Layout by screen size, following the prototype:
 * - below 640px: logo and burger, 64px tall
 * - 640px to 1023px: adds a compact Book a demo button, 72px tall
 * - 1024px and up: full desktop navigation with the Case studies, Resources and Blog dropdowns
 */
export function Header({ variant = "sticky", className }: HeaderProps) {
  return (
    <header
      className={cn(
        "z-40 border-b border-sky-soft/60",
        variant === "sticky" && "sticky top-0 bg-white/92 backdrop-blur-md backdrop-saturate-140",
        variant === "overlay" && "relative",
        className,
      )}
    >
      {/* relative: the wide Case studies and Blog dropdowns are positioned against this row */}
      <div className="relative mx-auto flex h-16 max-w-360 items-center justify-between gap-3 px-5 sm:h-18 sm:px-10 lg:px-20">
        <Logo preload className="w-33 lg:w-37.5" />

        <Navigation items={mainNavigation} />

        <div className="flex items-center gap-2.5">
          {/* Visibility sits on a wrapper because the button itself always sets display */}
          <div className="hidden sm:block">
            <ButtonLink href={siteConfig.bookDemoHref} size="sm" shape="pill" withArrow>
              Book a demo
            </ButtonLink>
          </div>
          <MobileMenu items={mainNavigation} />
        </div>
      </div>
    </header>
  );
}
