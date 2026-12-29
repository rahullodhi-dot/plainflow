import { clamp01, easeInOutCubic } from "@/lib/animation";

/*
  The homepage scroll zoom, worked out in the prototype's design pixels (the page is
  designed 1440 wide). Everything here is plain maths with no DOM access, so the
  timeline is easy to read and to tweak.

  P is the zoom progress, 0 to 1, over ZOOM_DISTANCE of scrolling:
    0.00 - 0.34  scrolling also pushes the laptop dashboard to finished
    0.00 - 0.40  push in: the hero grows around the laptop screen until it fills the view
    0.30 - 0.42  the background turns dark
    0.14 - 0.40  everything outside the laptop screen is cropped away, closing in gradually
    0.50 - 0.78  settle: the screen shrinks and slides onto the How it works panel
    0.66 - 0.86  How it works fades in
    0.87 - 0.915 the zoomed screen fades out, revealing the real panel underneath
*/

/** Design pixels of scrolling that the whole zoom takes. */
// Was 2000. Shortened after team feedback that the homepage felt slow to get through.
export const ZOOM_DISTANCE = 1300;
/** Design width of the page. */
export const DESIGN_WIDTH = 1440;
const HEADER_HEIGHT = 72;
const HERO_HEIGHT = 828;
const HOW_IT_WORKS_HEIGHT = 840;

/** Sizes that only change when the window is resized. */
export interface ZoomLayout {
  /** Real pixels per design pixel (window width / 1440). */
  scale: number;
  /** Visible height in design pixels. */
  viewHeight: number;
  /** Height of the sticky stage, in design pixels. */
  stageHeight: number;
  /** Real pixels the hero scrolls up before the stage sticks (short screens only). */
  preScroll: number;
  /** Middle of the visible area once the stage sticks, in design pixels from the stage top. */
  viewCenterY: number;
  /** Top of the How it works layer, in design pixels from the stage top. */
  howItWorksTop: number;
}

/** Where things are, measured from the page, in design pixels from the stage top-left. */
export interface ZoomTargets {
  /** Centre and half size of the laptop screen at rest. */
  screen: { x: number; y: number; halfWidth: number; halfHeight: number };
  /** Centre and width of the How it works panel the screen lands on. */
  panel: { x: number; y: number; width: number };
}

/** Stage sizes for a window, matching the prototype's rules for short screens. */
export function computeLayout(windowWidth: number, windowHeight: number): ZoomLayout {
  const scale = windowWidth / DESIGN_WIDTH;
  const viewHeight = windowHeight / scale;
  // Same fit factor as --hero-fit in globals.css
  const heroFit = Math.min(1, Math.max(0.55, (viewHeight - HEADER_HEIGHT - 6) / HERO_HEIGHT));
  const heroBoxHeight = Math.max(viewHeight, HEADER_HEIGHT + HERO_HEIGHT * heroFit + 6);
  // On short screens the stage grows so How it works can scroll fully into view
  const extra = Math.max(0, HOW_IT_WORKS_HEIGHT - viewHeight);
  const viewCenterY = heroBoxHeight - viewHeight / 2;

  return {
    scale,
    viewHeight,
    stageHeight: heroBoxHeight + extra,
    preScroll: (heroBoxHeight - viewHeight) * scale,
    viewCenterY,
    howItWorksTop: viewHeight >= HOW_IT_WORKS_HEIGHT ? viewCenterY - HOW_IT_WORKS_HEIGHT / 2 : heroBoxHeight - viewHeight,
  };
}

/** Everything the stage needs to draw one moment of the zoom. */
export interface ZoomFrame {
  /** Hero layer transform: move then scale, around the laptop screen centre. */
  hero: { translateX: number; translateY: number; scale: number };
  /** Laptop screen rectangle on the stage, for the crop and the card shadow. */
  card: { left: number; top: number; width: number; height: number; radius: number };
  /** Crop to the card once the zoom has pushed in far enough. */
  isCropped: boolean;
  /** How far the crop has closed in on the card, 0 (no crop) to 1 (exactly the card). */
  cropAmount: number;
  /** 0 to 1 opacities. */
  darkness: number;
  howItWorks: number;
  heroCard: number;
  shadow: number;
  /** Dashboard progress pushed by scrolling, 0 to 1. */
  dashboardProgress: number;
}

export function computeFrame(progress: number, layout: ZoomLayout, targets: ZoomTargets): ZoomFrame {
  const P = clamp01(progress);
  const { screen, panel } = targets;

  // Push in: scale until the screen fills the view (98.5%), and centre it vertically
  const fill = Math.min(DESIGN_WIDTH / (screen.halfWidth * 2), layout.viewHeight / (screen.halfHeight * 2)) * 0.985;
  const pushIn = easeInOutCubic(P / 0.4);
  let scale = 1 + (fill - 1) * pushIn;
  let translateX = 0;
  let translateY = (layout.viewCenterY - screen.y) * pushIn;

  // Settle: shrink to the panel's width and slide onto the panel
  const settle = easeInOutCubic((P - 0.5) / 0.28);
  const panelScale = panel.width / (screen.halfWidth * 2);
  scale += (panelScale - fill) * settle;
  translateX += (panel.x - screen.x) * settle;
  translateY += (panel.y - layout.viewCenterY) * settle;

  const centerX = screen.x + translateX;
  const centerY = screen.y + translateY;
  const halfWidth = screen.halfWidth * scale;
  const halfHeight = screen.halfHeight * scale;

  const heroCard = 1 - easeInOutCubic((P - 0.87) / 0.045);

  // The crop starts closing in part way through the push in, and is complete by P = 0.4
  const crop = clamp01((pushIn - 0.35) / 0.55);
  const cropAmount = P > 0.4 ? 1 : crop * crop * (3 - 2 * crop);

  return {
    hero: { translateX, translateY, scale },
    card: {
      left: centerX - halfWidth,
      top: centerY - halfHeight,
      width: halfWidth * 2,
      height: halfHeight * 2,
      radius: 6 + 16 * settle,
    },
    isCropped: cropAmount > 0.001,
    cropAmount,
    darkness: easeInOutCubic((P - 0.3) / 0.12),
    howItWorks: easeInOutCubic((P - 0.66) / 0.2),
    heroCard,
    shadow: settle * heroCard,
    dashboardProgress: clamp01(P / 0.34),
  };
}
