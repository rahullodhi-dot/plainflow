import { memo, useImperativeHandle, useMemo, useRef, type Ref } from "react";

import { CANVAS, createFlowScene, type FlowDot, type FlowLine } from "./geometry";
import type { HeroFrame } from "./useHeroTimeline";

/** Lets the timeline redraw the lines without going through React. */
export interface FlowLinesHandle {
  draw: (frame: HeroFrame) => void;
}

interface FlowLinesProps {
  ref: Ref<FlowLinesHandle>;
  sourceCount: number;
  outcomeCount: number;
}

// The moment before anything has appeared; used to create the SVG elements once
const FIRST_FRAME: HeroFrame = { time: 0, progress: 0, hover: [], reducedMotion: false };

/**
 * The animated lines on both sides of the laptop, drawn into one SVG.
 *
 * Performance: React renders the paths and dots only once. After that the timeline calls
 * draw() every frame, which writes the new values straight onto the existing elements.
 * The lines wobble forever, so this keeps React (and the rest of the laptop) out of the
 * per-frame work. memo() makes sure a parent re-render never touches this component.
 */
export const FlowLines = memo(function FlowLines({ ref, sourceCount, outcomeCount }: FlowLinesProps) {
  const pathElements = useRef<(SVGPathElement | null)[]>([]);
  const dotElements = useRef<(SVGCircleElement | null)[]>([]);

  // One scene per diagram. It keeps its arrays between frames and updates them in place.
  const scene = useMemo(() => createFlowScene(sourceCount, outcomeCount), [sourceCount, outcomeCount]);

  // Copy of the first frame for React's single render, so later in-place updates cannot leak into it
  const initialScene = useMemo(() => {
    const first = scene.build({ ...FIRST_FRAME, hover: Array(sourceCount).fill(0) });
    return { lines: first.lines.map((line) => ({ ...line })), dots: first.dots.map((dot) => ({ ...dot })) };
  }, [scene, sourceCount]);

  useImperativeHandle(
    ref,
    () => ({
      draw(frame) {
        const { lines, dots } = scene.build(frame);
        lines.forEach((line, index) => updatePath(pathElements.current[index], line));
        dots.forEach((dot, index) => updateDot(dotElements.current[index], dot));
      },
    }),
    [scene],
  );

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
      overflow="visible"
      className="pointer-events-none absolute inset-0 size-full"
    >
      {initialScene.lines.map((line, index) => (
        // pathLength="1" makes each path one unit long, so a dash offset from 1 to 0 draws it in
        <path
          key={index}
          ref={(element) => {
            pathElements.current[index] = element;
          }}
          {...pathAttributes(line)}
          pathLength={1}
          fill="none"
          strokeLinecap="round"
          strokeDasharray="1 2"
        />
      ))}
      {initialScene.dots.map((dot, index) => (
        <circle
          key={index}
          ref={(element) => {
            dotElements.current[index] = element;
          }}
          {...dotAttributes(dot)}
        />
      ))}
    </svg>
  );
});

/* Attribute values, rounded the same way for the first render and every later frame */

function pathAttributes(line: FlowLine) {
  return {
    d: line.d,
    stroke: line.color,
    strokeWidth: line.width.toFixed(2),
    strokeOpacity: line.opacity.toFixed(3),
    strokeDashoffset: (1 - line.drawn).toFixed(4),
  };
}

function dotAttributes(dot: FlowDot) {
  return {
    cx: dot.x.toFixed(1),
    cy: dot.y.toFixed(1),
    r: dot.radius,
    fill: dot.color,
    opacity: dot.opacity.toFixed(3),
  };
}

/**
 * Writes an attribute only when its value really changed. Once a line has finished
 * drawing, only its shape changes each frame, so colour and width writes are skipped.
 */
function setIfChanged(element: Element, name: string, value: string) {
  if (element.getAttribute(name) !== value) element.setAttribute(name, value);
}

function updatePath(element: SVGPathElement | null, line: FlowLine) {
  if (!element) return;
  const values = pathAttributes(line);
  setIfChanged(element, "d", values.d);
  setIfChanged(element, "stroke", values.stroke);
  setIfChanged(element, "stroke-width", values.strokeWidth);
  setIfChanged(element, "stroke-opacity", values.strokeOpacity);
  setIfChanged(element, "stroke-dashoffset", values.strokeDashoffset);
}

function updateDot(element: SVGCircleElement | null, dot: FlowDot) {
  if (!element) return;
  const values = dotAttributes(dot);
  setIfChanged(element, "cx", values.cx);
  setIfChanged(element, "cy", values.cy);
  setIfChanged(element, "fill", values.fill);
  setIfChanged(element, "opacity", values.opacity);
}
