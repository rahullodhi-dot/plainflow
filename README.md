# Plainflow Website

Marketing website for Plainflow, built with Next.js (App Router), TypeScript and Tailwind CSS.

The design reference lives in the separate "Plainflow homepage scroll prototype" export. That folder is
used only as a visual and content reference. No code is copied from it directly.

## Stack

- Next.js (App Router, Server Components by default)
- TypeScript (strict mode)
- Tailwind CSS
- Motion for animations
- Lucide React for icons
- React Hook Form and Zod for forms

## Scripts

```bash
npm run dev     # start the local dev server
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Folder structure

```
src/
  app/                    Routes. One folder per page.
    about/
    blog/[slug]/          Blog listing and single article
    book-a-demo/
    case-studies/[slug]/  Case study listing and single case study
    cfo-guides/
    contact/
    faq/
    solutions/
    videos/
  components/
    ui/                   Small generic building blocks (Button, Container, Eyebrow)
    layout/               Header, Footer, Navigation
    shared/               Sections reused across several pages (CTA band, FAQ list)
    forms/                Form components (demo booking, guide download, contact)
    sections/<page>/      Sections used by one page only
  config/                 Site-wide settings (name, URL, SEO defaults)
  data/                   Static content kept outside the UI (navigation, FAQs, case studies)
  lib/                    Helpers and utilities
  services/               API and CMS integration layer, kept apart from the UI
  types/                  Shared TypeScript types

public/
  images/  icons/  logos/  fonts/  videos/
```

Empty folders contain a `.gitkeep` file so they are tracked by git until real files are added.
