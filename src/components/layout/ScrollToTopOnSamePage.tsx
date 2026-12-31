"use client";

import { useEffect } from "react";

/**
 * Clicking a link to the page you are already on, for example in the footer, jumps to its top.
 * Next.js keeps the scroll position in that case, which looks as if the link did nothing.
 * Rendered once by the root layout and shows nothing itself.
 */
export function ScrollToTopOnSamePage() {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (opensElsewhere || !link || link.target === "_blank") return;

      // Same address without a #section, so links to a section still go to that section
      const isThisPage = link.href === window.location.origin + window.location.pathname;
      if (isThisPage && !window.location.search) window.scrollTo({ top: 0, behavior: "instant" });
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
