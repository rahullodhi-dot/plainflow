import type { NextConfig } from "next";

import { siteConfig } from "./src/config/site";

const isDev = process.env.NODE_ENV === "development";

// Matches only the production hostnames, for example "(?:plainflow\.ai|www\.plainflow\.ai)"
const indexedHostPattern = `(?:${siteConfig.indexedHosts.map((host) => host.replace(/\./g, "\\.")).join("|")})`;

/*
  Content Security Policy: tells the browser which sources it may load code and assets from.
  First-party assets are self-hosted by next/font. External origins are listed only in the
  directives used by Google Tag Manager, Analytics beacons and Google Drive video previews.

  'unsafe-inline' for scripts is required by Next.js for its own hydration scripts when pages
  are statically rendered. The stricter nonce-based setup forces every page to render on each
  request, which a static marketing site does not need. See the Next.js CSP guide in
  node_modules/next/dist/docs/01-app/02-guides/content-security-policy.md.
  'unsafe-eval' is only added in development, where React needs it for debugging.

  When adding analytics, a video host, a form service or any third-party script,
  add its domain to the matching directive here, or the browser will block it.
*/
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // Google Tag Manager sends some tracking hits as image or fetch requests to its own
  // domain (for example /td), so it is allowed in both img-src and connect-src.
  "img-src 'self' blob: data: https://www.googletagmanager.com https://www.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://www.google.com https://www.googletagmanager.com",
  "media-src 'self'",
  "frame-src 'self' https://drive.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

/* Security headers sent with every response */
const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  /*
    Only ever load this site over HTTPS, for two years. includeSubDomains and preload are left
    out on purpose: they would also force HTTPS on every other subdomain of the final domain.
    Add them once all subdomains are confirmed to support HTTPS.
  */
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Stop browsers guessing file types, which can turn an upload into a script
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Do not allow the site inside frames on other domains (clickjacking); older browsers read this one
  { key: "X-Frame-Options", value: "DENY" },
  // Send only the domain, not the full URL, when linking to other sites
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Turn off device features the site never uses
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  // Allow temporary Cloudflare Quick Tunnel hostnames to request dev assets and HMR.
  allowedDevOrigins: ["*.trycloudflare.com"],
  cacheComponents: true,
  partialPrefetching: true,
  // Do not advertise the framework in an X-Powered-By header
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      /*
        Keep every host except the production domain out of search results: Vercel preview
        and deployment URLs, and localhost. Search engines still read robots.txt there, see
        this header and drop the page. Nothing needs changing when the domain goes live.
      */
      {
        source: "/(.*)",
        missing: [{ type: "host", value: indexedHostPattern }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Case studies used to sit at the customer's name. Customers are no longer named,
      // so the old addresses forward to the new sector-based ones.
      ...[
        ["indospace", "real-estate-fund-reporting"],
        ["calibre", "manufacturing-inventory-valuation"],
        ["mediamint", "media-services-client-profitability"],
        ["integris", "medtech-multi-entity-consolidation"],
        ["wingify", "saas-month-end-close"],
      ].map(([oldSlug, newSlug]) => ({
        source: `/case-studies/${oldSlug}`,
        destination: `/case-studies/${newSlug}`,
        permanent: true,
      })),
      {
        source: "/youtube",
        destination: "https://youtube.com/@Plainflow_AI",
        permanent: true,
      },
      {
        source: "/book-a-demo",
        destination: "https://calendly.com/plainflow-intro/30min",
        permanent: false,
      },
      {
        source: "/book",
        destination: "https://calendly.com/plainflow-intro/30min",
        permanent: false,
      },
      {
        source: "/solution",
        destination: "/product-and-solutions",
        permanent: true,
      },
      {
        source: "/product-and-solution",
        destination: "/product-and-solutions",
        permanent: true,
      },
      {
        source: "/case-study",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/cases",
        destination: "/case-studies",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
