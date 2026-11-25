import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { mainNavigation } from "@/data/navigation";

import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Navigation } from "./Navigation";

/**
 * Site header, rendered once in the root layout.
 *
 * Layout by screen size, following the prototype:
 * - below 640px: logo and burger, 64px tall
 * - 640px to 1023px: adds a compact Book a demo button, 72px tall
 * - 1024px and up: full desktop navigation with the Resources dropdown
 *
 * It stays sticky with a light blurred background so content scrolls underneath.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-sky-soft/60 bg-white/92 backdrop-blur-md backdrop-saturate-140">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between gap-3 px-5 sm:h-18 sm:px-10 lg:px-20">
        <Logo preload className="w-33 lg:w-37.5" />

        <Navigation items={mainNavigation} />

        <div className="flex items-center gap-2.5">
          {/* Visibility sits on a wrapper because the button itself always sets display */}
          <div className="hidden sm:block">
            <ButtonLink href={siteConfig.bookDemoHref} size="sm" withArrow>
              Book a demo
            </ButtonLink>
          </div>
          <MobileMenu items={mainNavigation} />
        </div>
      </div>
    </header>
  );
}
