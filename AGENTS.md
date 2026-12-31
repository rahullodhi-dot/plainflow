<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Plainflow website: rules for anyone editing this project

This file is for AI tools (v0, Claude, Cursor and similar) and for developers. Read it fully
before changing anything. Follow the existing patterns; do not invent new ones.

## 1. Stack

- Next.js (App Router) with TypeScript in strict mode
- Tailwind CSS v4 for all styling (design tokens live in `src/app/globals.css`)
- Lucide React for icons, Motion for animation, React Hook Form and Zod for forms
- Do not add shadcn/ui, a state library (Redux, Zustand, TanStack Query) or any other
  dependency unless the request explicitly asks for it

## 2. Where things live

```
src/
  app/                    Routes. One folder per page, each with its own metadata
    page.tsx              Homepage. Renders its own header (see "Homepage section order")
    (site)/               Every other page. (site)/layout.tsx adds the normal sticky header
  components/
    ui/                   Small generic pieces: ButtonLink, Eyebrow
    layout/               Header, Navigation, MobileMenu, Logo (Footer goes here too)
    shared/               Sections used on more than one page
    forms/                Form components
    sections/<page>/      Sections used by one page only, e.g. sections/home/Hero.tsx
  config/site.ts          Site name, URL, logo, Book a demo link
  data/                   ALL website copy and numbers (navigation.ts, home.ts, ...)
  lib/                    Helpers (cn, animation maths, formatting)
  types/index.ts          Shared TypeScript types for the data files
public/images, logos, icons, fonts, videos
```

## 3. The golden rule: content lives in `src/data`, never in components

Every visible text, number, label and link comes from a file in `src/data/`.
Components only decide how things look and move.

- To change wording or a number: edit the data file only. Do not touch the component.
- Never hardcode copy inside a `.tsx` component.
- Every data object is typed by an interface in `src/types/index.ts`. If you add a new
  field, add it to the interface first, then to the data, then use it in the component.
- Icons in data files are string keys (for example `"database"`), not components.
  The key is mapped to a Lucide icon in `src/components/sections/home/heroIcons.ts`.

## 4. Common content changes (step by step)

### Change text or a number
Find the value in `src/data/*.ts` and edit it. Example: hero revenue figure is
`heroDashboard.metrics[0].value` in `src/data/home.ts`. The count-up animation, desktop
laptop and mobile diagram all update automatically.

### Change formatted numbers
Metrics use `{ value, prefix, suffix, decimals }`. `{ value: 24.8, prefix: "$", suffix: "M", decimals: 1 }`
renders as `$24.8M`. Change the value as a plain number, never as a string.

### Change status messages with live counts
Templates use `{placeholders}`, for example `"Reconciling · {done} of {total} sources"`.
Keep the placeholders; change only the surrounding words.

### Add or remove a navigation link
Edit `mainNavigation` in `src/data/navigation.ts`. Items with `children` become a
dropdown on desktop and a collapsible group on mobile. Both menus update together.

The Resources menu shows columns: a child with a `column` gets an icon, a few direct links and an
"All ..." link. `/videos?talk=L1` opens that talk and `/faq?question=erp` opens that answer, using the
ids in `videos.ts` and `faq.ts`. If a title changes there, change it in the menu too.

### Add or remove an item in a list
Add or remove the object in the array in the data file. Keep the same shape as the
other items. Limits that exist because of the design:
- `heroSources` and `heroOutcomes` (homepage laptop): keep exactly 4 items each.
  The line drawing and chip positions are designed for four rows.
- `heroDashboard.metrics`: keep exactly 3 (the screen shows a three column grid).
- `heroDashboard.sidebar`: up to 6 short labels fit on the laptop screen.
- `heroProof` (strip under the hero): keep exactly 4 claims.
  The strip has a fixed height on desktop and must stay inside the first screen.

### How it works section (`howItWorksContent` in `src/data/home.ts`)
- `steps`: exactly 3 (Connect, Consolidate, Report). Each has a title, description and caption.
- `connect.sources`: keep exactly 4 short labels. The animation draws one line per source.
- `assurance`: one short line shown under the steps. The section has no button: the header and the
  closing call to action already have Book a demo.
- `consolidate.entities`: keep 6. The table is sized for six rows. The consolidated total is
  the sum of the balances, so it updates by itself.
- `consolidate.statuses`: exactly 4, in order; the last one is the finished state.
- `report.financials`: only revenue, cost of sales and operating expenses are stored. Gross
  profit, expenses and net profit are calculated, so never add them as separate numbers.
- `report.chart`: 8 bar heights between 0 and 1. The last bar is highlighted. Mobile shows the last 5.
- Animation timings live in the scene components (`how-it-works/scenes/`), not in the data.

### Homepage section order
The team set this order; keep it in `app/page.tsx`: hero with the security strip, what we do,
how it works, three customer results, why Plainflow, one customer quote, founder, five FAQs, advisory firm banner,
closing call to action. The old scroll zoom (`components/sections/home/scroll-zoom/`) is switched
off, because it needs How it works to come straight after the hero.

### Desktop hero must fit the first screen
The header, hero text, laptop and proof strip are designed to fit in one screen on
desktop. On short screens the bottom strip may drop below the fold, so the headline stays large.
The `--hero-fit` CSS variable in `globals.css` scales the hero down on short screens, using
pure CSS. Do not add new elements inside the desktop hero, and do not remove the
`--hero-fit` classes in `Hero.tsx` or `HeroWaves.tsx`.

### Frequently asked questions
`src/data/faq.ts` is the master copy. Other pages pick questions by id with `pickFaq([...])`, so the
same question always has the same answer. Limits set by the team: homepage 5, Product & Solutions 3,
CFO Guides 3, About none. Do not show the same question on two of these pages.
Case study pages have their own questions about that story.

### Cookies and analytics
Google Tag Manager loads only after the visitor accepts the cookie notice
(`components/layout/CookieConsent.tsx`, copy in `src/data/cookies.ts`). Add any new tracking there too.

### Add a new icon
1. Add the key to the `HeroIconKey` type in `src/types/index.ts`.
2. Map the key to a Lucide icon in `heroIcons.ts`.
3. Use the key in the data file.

### Replace an image
Put the file in `public/images/` (or `public/logos/`), then update the path in the data
or config file. Always use `next/image` with real `width`, `height` and a useful `alt`.

### Change the Book a demo link, site name or URL
Edit `src/config/site.ts`.

## 5. Adding something new

### A new page
1. Create `src/app/<route>/page.tsx` as a Server Component.
2. Export a `metadata` object with a unique `title` and `description` for that page.
3. Put its sections in `src/components/sections/<route>/`.
4. Put its copy in `src/data/<route>.ts` with types in `src/types/index.ts`.
5. Add it to `mainNavigation` if it belongs in the menu.

### A new section on an existing page
1. Create the component in `src/components/sections/<page>/`.
2. Put its content in that page's data file.
3. Import it in the page and place it in order.
4. Reuse `ButtonLink` and `Eyebrow` from `src/components/ui/` instead of restyling buttons or labels.

## 6. Removing something

- Remove the item from the data file. If a whole section goes, remove its import from the
  page, delete the component file, and delete the data and types it used.
- Search the project for the removed name afterwards so nothing still references it.
- Do not leave commented-out code behind.

## 7. Styling rules

- Tailwind classes only. No CSS modules, no styled-components, no new global CSS unless it
  is a design token or keyframe in `globals.css`.
- Headings use the shared scale in `globals.css`: `heading-home` (homepage h1), `heading-page`
  (h1), `heading-section` (h2), `heading-section-narrow` (h2 in a half-width tablet column),
  `heading-card` (h3). Do not set heading sizes by hand.
- Every page except the homepage starts with `PageHero` (`components/shared/PageHero.tsx`), so all
  page tops share one white background, height and layout.
- Colour meaning in product screens and pictures: red is only for the brand and buttons, green
  (`success`) for matched or done, amber (`warning`) for exceptions, blue for chart data.
- Use the design tokens: `text-ink`, `text-body`, `text-muted`, `bg-brand`, `text-sky-deep`,
  `bg-surface`, `bg-panel`, `text-success`, `font-display`, `font-mono`, `ease-out-expo`.
  Do not paste raw hex colours when a token exists.
- Small text uses `text-xs`, `text-label`, `text-sm`, `text-note` or `text-base`. These tokens have a
  floor (12px labels, 16px body) so text stays readable on small laptops.
- Sizes in rem, never px. On desktop the root font size scales with the screen width
  (the design is drawn at 1440px), so px values would break the scaling. Tailwind spacing
  numbers are px divided by 4: `w-59` is 236px, `top-7.5` is 30px. For odd values use rem,
  for example `text-[0.9375rem]` for 15px.
- Inline `style` only for values that change every animation frame. Everything static is a class.
- Breakpoints: below 640px phone, `sm` 640px tablet, `lg` 1024px desktop.
- Respect reduced motion. New animations must stop or show their final state when
  `prefers-reduced-motion` is set (the global rule in `globals.css` covers CSS animations).

## 8. Component rules

- Server Components by default. Add `"use client"` only when the component needs state,
  effects or browser events, and keep that client part as small as possible.
- One responsibility per component. Split large components into small named pieces.
- Use `cn()` from `src/lib/utils.ts` for conditional classes.
- Do not edit animation maths (`hero-laptop/geometry.ts`, `useHeroTimeline.ts`,
  `HeroWaves.tsx`) for content changes. They contain no content.

## 9. Code style

- Comments are short, plain English, written like a person explaining the code to a colleague.
  No emojis in comments or code.
- Every component has a short comment above it saying what it is and where it is used.
- Clear names over abbreviations (`sourceCount`, not `sc`).
- No `any`. No unused imports.

## 10. Security rules

- Never use `dangerouslySetInnerHTML`, inline `<script>` tags, `eval` or `new Function`.
  Render content as normal JSX text so React escapes it. If rich text from a CMS is ever
  needed, sanitise it first.
- Security headers and the Content-Security-Policy live in `next.config.ts`. Any new external
  service (analytics, video host, form service, CMS images, fonts from a CDN) must be added to
  the matching CSP directive there, otherwise the browser blocks it. Do not loosen the policy
  with wildcards such as `*` or `https:`.
- Links that open in a new tab must have `rel="noopener noreferrer"`.
- Never commit secrets. Keep keys in `.env.local` (already git-ignored) and in the Vercel
  dashboard. Only values that are safe to show the public may use the `NEXT_PUBLIC_` prefix.
- Forms: validate with Zod on the client for a good experience, and validate again on the
  server before using the data. Never trust client-side validation alone.
- External images need an explicit `images.remotePatterns` entry for that exact host.
- Do not add dependencies without a clear need; run `npm audit` after adding one.

## 11. Before you finish

Run both and fix every error:

```bash
npm run lint
npm run build
```

Then check the change at phone (390px), tablet (834px) and desktop (1440px) widths.
