/**
 * Site-wide settings used by metadata, the header and structured data.
 * `url` is always the production domain, even on Vercel previews, so canonical links,
 * the sitemap and structured data never point search engines at a temporary address.
 */
const calendlyUrl = "https://calendly.com/plainflow-intro/30min";

export const siteConfig = {
  name: "Plainflow",
  tagline: "Complexity untangled.",
  description:
    "Plainflow brings your ERPs, spreadsheets and entities into one trusted financial view in days, without replacing a single system.",
  url: "https://plainflow.ai",
  /** Hostnames that may be indexed. Every other host (Vercel previews, localhost) is sent noindex. */
  indexedHosts: ["plainflow.ai", "www.plainflow.ai"],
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
