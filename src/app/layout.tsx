import type { Metadata } from "next";
import { JetBrains_Mono, Poppins, Space_Grotesk } from "next/font/google";

import { CookieConsent } from "@/components/layout/CookieConsent";
import { ScrollToTopOnSamePage } from "@/components/layout/ScrollToTopOnSamePage";
import { siteConfig } from "@/config/site";

import "./globals.css";

/*
  Fonts from the prototype, self-hosted through next/font.
  Each one is exposed as a CSS variable that globals.css maps to a Tailwind font family.
*/
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Defaults for every page. Each page overrides title and description with its own.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      {/* The header lives in the page layouts: (site)/layout.tsx and the homepage itself */}
      <body>
        {children}
        <CookieConsent />
        <ScrollToTopOnSamePage />
      </body>
    </html>
  );
}
