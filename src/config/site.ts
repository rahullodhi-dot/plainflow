/**
 * Site-wide settings used by metadata, the header and structured data.
 * The production URL is read from the environment so preview deployments
 * can point to their own domain.
 */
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
  calendlyUrl: "https://calendly.com/plainflow-intro/30min",
  // Book a demo links point to /book-a-demo, which redirects directly to Calendly
  bookDemoHref: "/book-a-demo",
} as const;
