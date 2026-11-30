import type { ReactNode } from "react";

/**
 * Top-level template for smooth page transitions across the entire site.
 * Unlike layout.tsx which persists across route changes, template.tsx
 * creates a fresh instance on every navigation, so the incoming page lifts
 * gently into place. The animation (pageEnter in globals.css) moves the page
 * only and never fades it from opacity 0, which would hide the first paint from Chrome.
 */
export default function RootTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}
