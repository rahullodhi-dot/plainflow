import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** Preload the image. Only the logo visible on first paint should set this. */
  preload?: boolean;
  /** Called after the logo is clicked, used by the mobile menu to close itself. */
  onNavigate?: () => void;
}

/**
 * Plainflow wordmark linking to the homepage.
 * Width is set through className, height follows the SVG aspect ratio.
 */
export function Logo({ className, preload = false, onNavigate }: LogoProps) {
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className="block" onClick={onNavigate}>
      <Image
        src={siteConfig.logo.src}
        alt={siteConfig.name}
        width={siteConfig.logo.width}
        height={siteConfig.logo.height}
        preload={preload}
        className={cn("block h-auto", className)}
      />
    </Link>
  );
}
