/**
 * Site-wide settings used by metadata, the header and structured data.
 * The production URL is read from the environment so preview deployments
 * can point to their own domain.
 */
const calendlyUrl = "https://calendly.com/plainflow-intro/30min";

export const siteConfig = {
  name: "Plainflow",
  tagline: "Complexity untangled.",
  description:
    "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view in days, without replacing a single system.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  logo: {
    src: "/logos/plainflow-logo.svg",
    // Intrinsic size of the SVG file, used to keep the aspect ratio and avoid layout shift
    width: 908,
    height: 173,
  },
  calendlyUrl,
  // Book a demo links go straight to Calendly. Linking to /book-a-demo instead made Next.js
  // prefetch its redirect in the background, which the CSP blocks (console error on every page).
  // The /book-a-demo route still redirects, so old links keep working.
  bookDemoHref: calendlyUrl,
} as const;
