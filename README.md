# Sanctify

Marketing site for **Sanctify**, a social media marketing agency in Panjim, Goa. Built as a
single-page, dark editorial landing site aimed at Goan hospitality, wellness and lifestyle brands.

![Desktop](docs/preview-desktop.webp)
![Mobile](docs/preview-mobile.webp)

## Stack

| Concern  | Choice                                        |
| -------- | --------------------------------------------- |
| Framework| Next.js 16 (App Router, Turbopack) + React 19 |
| Language | TypeScript                                    |
| Styling  | Tailwind CSS v4 (CSS-first `@theme` tokens)   |
| Fonts    | Fraunces (display) + Inter (UI), via `next/font` |
| Email    | Resend REST API (optional)                    |

No component library and no animation library — motion is CSS driven by a small
`IntersectionObserver` wrapper, so the JS payload stays minimal.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # production build (also type-checks)
npm run lint
```

## Editing content

Almost all copy lives in two files, so you rarely need to touch layout code:

- **`src/lib/site.ts`** — business name, contact details, address, socials, nav.
- **`src/lib/content.ts`** — stats, services, case studies, process, testimonials, pricing, FAQ.

> [!IMPORTANT]
> The client names, metrics, testimonials, address and phone number currently in these files are
> **illustrative placeholders**. Replace them with real data before launch — published case-study
> numbers are a legal and reputational claim.

Also update before going live:

- `site.url` in `src/lib/site.ts` (drives canonical URLs, OG tags, sitemap and JSON-LD).
- The `address` and `geo` values in the JSON-LD block in `src/app/layout.tsx`.
- `src/app/favicon.ico`.
- The legal templates in `src/app/privacy/page.tsx` and `src/app/terms/page.tsx` — both are
  starting points, not legal advice, and should be reviewed against India's DPDP Act 2023.

## Contact form

`POST /api/enquiry` validates submissions server-side, silently absorbs honeypot hits, and then
forwards the enquiry by email.

Email delivery is **optional by design**: with no credentials set the route still validates and
accepts the submission and logs it server-side, so the form never appears broken in development.
To actually deliver mail, set the variables in [`.env.example`](.env.example):

```bash
cp .env.example .env.local
```

| Variable             | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `RESEND_API_KEY`     | Resend API key. Omit to disable delivery.          |
| `ENQUIRY_FROM_EMAIL` | Verified sender on your Resend domain. Required.   |
| `ENQUIRY_TO_EMAIL`   | Recipient. Falls back to `site.contact.email`.     |

## Project structure

```
src/
├── app/
│   ├── api/enquiry/route.ts   # contact form handler
│   ├── layout.tsx             # fonts, metadata, LocalBusiness JSON-LD
│   ├── page.tsx               # section composition + FAQPage JSON-LD
│   ├── globals.css            # design tokens, utilities, keyframes
│   ├── opengraph-image.tsx    # generated 1200×630 social card
│   ├── privacy|terms/         # legal pages
│   └── robots.ts, sitemap.ts
├── components/
│   ├── sections/              # one file per landing-page section
│   ├── ui/                    # button, logo, reveal, section-heading
│   ├── site-header.tsx        # sticky nav + mobile drawer
│   └── site-footer.tsx
└── lib/                       # site config + all marketing copy
```

## Design notes

- **Palette** is defined once in `globals.css` under `@theme`: `ink` surfaces, warm `sand` type,
  `brass` accents, with `teal` and `clay` as secondaries.
- **Accent gradient** (`text-gradient-brass`) deliberately stays inside the gold family. An earlier
  version blended brass into teal, which passed through a muddy olive and hurt legibility.
- **Case-study tiles** use the identity's arch motif over a gradient rather than photography, so
  they read as intentional art direction until real imagery is available. Swap the `<svg>` block in
  `src/components/sections/work.tsx` for `next/image` when photos exist.
- **Avoid glyphs outside the Latin subset** in display-font text. `next/font` subsets Fraunces to
  `latin`, so characters like `→` (U+2192) render as an empty box. Rupee, `×` and accented Latin are
  all fine.

## Accessibility

- Skip link, labelled landmarks, and a focus-visible ring on all interactive elements.
- FAQ uses native `<details>`/`<summary>` so it works without JavaScript.
- The client marquee is `aria-hidden` with a screen-reader-only text equivalent.
- All scroll reveals and the marquee collapse to their final state under
  `prefers-reduced-motion: reduce`.

## Deploying

Deploy on Vercel (or any Node host). Set the environment variables above in the project settings,
and point `site.url` at the production domain so canonical tags, the sitemap and OG metadata resolve
correctly.
