import type { ReactNode } from "react";

/**
 * Top-level template for smooth page transitions across the entire site.
 * Unlike layout.tsx which persists across route changes, template.tsx
 * creates a fresh instance on every navigation, allowing the incoming page
 * to smoothly cross-fade and lift into place without abrupt DOM flashes.
 */
export default function RootTemplate({ children }: { children: ReactNode }) {
  return <div className="animate-page-enter">{children}</div>;
}
