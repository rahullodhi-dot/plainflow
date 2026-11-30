import Image from "next/image";
import type { ReactNode } from "react";

interface LaptopFrameProps {
  /** Screen opacity, 0 to 1, so the display can fade on after the frame appears. */
  screenOpacity: number;
  /** What is shown on the screen. */
  children: ReactNode;
}

/**
 * Laptop drawing: black bezel, camera notch and the keyboard base image.
 * Positions are the prototype's design pixels divided by 4 (Tailwind spacing),
 * so left-108 means 432px. The whole laptop is scaled to 90% around its base.
 */
export function LaptopFrame({ screenOpacity, children }: LaptopFrameProps) {
  return (
    <>
      {/* Faint red glow behind the laptop */}
      <div
        aria-hidden="true"
        className="absolute top-10 left-55 h-120 w-250 bg-[radial-gradient(ellipse_at_50%_52%,rgba(139,0,13,0.045)_0%,rgba(139,0,13,0)_62%)]"
      />
      {/* Soft shadow on the "floor" under the laptop */}
      <div
        aria-hidden="true"
        className="absolute top-[29.625rem] left-[23.0625rem] h-11 w-[43.875rem] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(10,16,32,0.34)_0%,rgba(10,16,32,0.12)_45%,rgba(10,16,32,0)_72%)] blur-[0.3125rem]"
      />

      <div className="absolute top-0 left-0 h-130 w-360 origin-[45rem_30.3125rem] scale-90">
        {/* Bezel */}
        <div
          aria-hidden="true"
          className="absolute top-5.5 left-108 h-94.5 w-144 rounded-[1.125rem_1.125rem_0.25rem_0.25rem] bg-[#08090C] shadow-[0_0_0_0.09375rem_#B8B8BF,0_0_0_0.15625rem_rgba(255,255,255,0.7),0_1.5rem_3.125rem_rgba(10,16,32,0.16)]"
        />

        {/* Keyboard base */}
        <Image
          src="/images/laptop-base.webp"
          alt=""
          width={1250}
          height={148}
          preload
          className="pointer-events-none absolute top-[24.9375rem] left-[22.34375rem] h-[5.375rem] w-[45.3125rem] select-none"
        />

        {/* Screen */}
        <div
          data-zoom-source
          className="absolute top-7.5 left-110 flex h-90.5 w-140 overflow-hidden rounded-[0.625rem] bg-white text-left text-ink"
          style={{ opacity: screenOpacity }}
        >
          {children}
        </div>

        {/* Camera notch, drawn over the top edge of the screen */}
        <div aria-hidden="true" className="absolute top-7.5 left-171 h-[0.9375rem] w-18 rounded-b-[0.5625rem] bg-[#08090C]">
          <div className="absolute top-[0.3125rem] left-[2.125rem] size-1 rounded-full bg-[#1B2030] shadow-[inset_0_0_0_0.0625rem_#2A3142]" />
        </div>
      </div>
    </>
  );
}
