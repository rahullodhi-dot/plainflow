/**
 * Thin blue line along the top of the window that fills as the visitor scrolls the page.
 * Used on /case-studies. Pure CSS: browsers without scroll timelines simply do not show it,
 * and it stays hidden when reduced motion is on.
 */
export function ScrollProgressBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-linear-to-r from-sky-soft to-sky motion-safe:supports-[animation-timeline:scroll()]:animate-scroll-fill motion-safe:supports-[animation-timeline:scroll()]:[animation-timeline:scroll()]"
    />
  );
}
