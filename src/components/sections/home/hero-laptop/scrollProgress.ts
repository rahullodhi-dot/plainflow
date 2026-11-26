/**
 * Dashboard progress pushed in by the homepage scroll zoom, from 0 to 1.
 *
 * The scroll animation writes here on every frame and the hero timeline reads it on its
 * own frames. Sharing a plain object (instead of a React prop) means scrolling never
 * re-renders the laptop. Scrolling can only move the dashboard forward: the timeline
 * shows whichever is further along, this value or the automatic playback.
 */
export const heroScrollProgress = { current: 0 };
