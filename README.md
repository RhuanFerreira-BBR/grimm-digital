# Grimm — Production Website (`grimmdev.com`)

Production static website for **Grimm**, an independent software engineering studio in Porto Alegre, Brazil. Built strictly following the Grimm Brand Guideline (`reference/grimm-brand-guideline.md`) and approved Google Stitch layouts (`reference/*.html`).

> _Dark tales, bright code._ / _Contos sombrios, código luminoso._

---

## Stack

- **Framework:** Next.js 15 (App Router) configured with `output: 'export'` and `trailingSlash: true` (100% static HTML/CSS/JS output in `out/`, zero server runtime)
- **UI & Language:** React 19, TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling:** Tailwind CSS v4 with brand tokens defined as CSS variables in `src/app/globals.css`
- **Fonts (self-hosted, zero runtime CDN):** `@fontsource/fraunces` (normal + italic), `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Icons:** `lucide-react`
- **Blog Engine:** Build-time MDX compiled via `@mdx-js/mdx`, `gray-matter`, `remark-gfm`, `rehype-slug`, and `rehype-pretty-code` (`shiki` with `vesper` theme)
- **Forms:** Client-side Zod validation + honeypot anti-spam (`_gotcha`), posting JSON to Formspree (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`, defaulting to `https://formspree.io/f/xbgyapql`)
- **Quality:** ESLint 9 + Prettier 3 + `pnpm`

---

## Routes & Internationalization

English is the default locale at the root; Brazilian Portuguese lives under `/pt-br`.

| Page                        | English (default)                      | Português (BR)                                   |
| --------------------------- | -------------------------------------- | ------------------------------------------------ |
| Home                        | `/`                                    | `/pt-br/`                                        |
| Services index              | `/services/`                           | `/pt-br/servicos/`                               |
| Web Development             | `/services/web-development/`           | `/pt-br/servicos/desenvolvimento-web/`           |
| Headless Commerce           | `/services/headless-commerce/`         | `/pt-br/servicos/commerce-headless/`             |
| Adobe Experience Manager    | `/services/adobe-experience-manager/`  | `/pt-br/servicos/adobe-experience-manager/`      |
| Performance & Accessibility | `/services/performance-accessibility/` | `/pt-br/servicos/performance-acessibilidade/`    |
| How we work                 | `/how-we-work/`                        | `/pt-br/como-trabalhamos/`                       |
| Work index                  | `/work/`                               | `/pt-br/trabalhos/`                              |
| Global AEM Platform         | `/work/global-aem-platform/`           | `/pt-br/trabalhos/plataforma-global-aem/`        |
| Headless Commerce Case      | `/work/headless-commerce-storefront/`  | `/pt-br/trabalhos/storefront-commerce-headless/` |
| Static Font CDN Case        | `/work/static-font-cdn/`               | `/pt-br/trabalhos/cdn-estatica-de-fontes/`       |
| Blog index                  | `/blog/`                               | `/pt-br/blog/`                                   |
| Blog post                   | `/blog/[slug]/`                        | `/pt-br/blog/[slug]/`                            |
| Contact                     | `/contact/`                            | `/pt-br/contato/`                                |
| 404 (noindex)               | `/404/`                                | `/pt-br/404/`                                    |

- Every page emits `canonical`, `hreflang` alternates (`en`, `pt-BR`, `x-default` → EN), localized Open Graph, and Twitter Card metadata.
- `sitemap.xml`, `robots.txt`, and `llms.txt` are statically exported at build time covering both locales.
- **Host-level redirect note:** `grimmdev.com.br` should be configured with a `301` redirect to `https://grimmdev.com/pt-br/` at the DNS/Hostinger panel level (no application code required).

---

## Running Locally

### Prerequisites

- Node.js 22+
- `pnpm` (`corepack enable` or `npm install -g pnpm`)

### Commands

```bash
# Install dependencies
pnpm install

# Start development server (http://localhost:3000)
pnpm dev

# Typecheck and lint
pnpm typecheck
pnpm lint

# Check formatting
pnpm format:check

# Build static export into out/
pnpm build
```

To preview the static `out/` directory locally as a plain static site:

```bash
npx serve out
```

To test the GitHub Pages subpath build locally:

```bash
NEXT_PUBLIC_BASE_PATH=/grimm-digital pnpm build
```

### Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — Canonical site origin (default: `https://grimmdev.com`).
- `NEXT_PUBLIC_BASE_PATH` — Optional subpath prefix for GitHub Pages preview (leave unset on the root domain).
- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — Formspree POST endpoint (default: `https://formspree.io/f/xbgyapql`).
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Optional WhatsApp number with country code (e.g. `+5551999999999`). Renders a discreet channel link on the Contact page and Footer when set; renders nothing when empty.

> **Analytics:** Google Tag Manager / GA4 (`GTM-WCMLJZ7P`) is embedded in the root layout `<head>` and loads **only in production builds** (`NODE_ENV === 'production'`), never in local development.

---

## Adding a Blog Post

Blog posts are `.mdx` files stored by locale:

- English posts: `content/blog/en/<slug>.mdx` → `/blog/<slug>/`
- Portuguese posts: `content/blog/pt-br/<slug>.mdx` → `/pt-br/blog/<slug>/`

### Frontmatter Schema

Every post is validated with Zod at build time (`src/lib/blog.ts`):

```mdx
---
title: 'Your Post Title'
description: 'One or two direct sentences summarizing the engineering topic.'
date: '2026-05-01'
locale: 'en' # 'en' or 'pt-br' — must match its folder
tags: ['Performance', 'Architecture']
cover: '/images/plates/plate-fonts-compass.webp' # optional
coverAlt: 'Descriptive alt text for the cover engraving' # optional
coverCaption: 'FIG. 07 — CAPTION IN MONO' # optional
translationSlug: 'slug-in-other-locale' # optional, links language switcher + hreflang directly
relatedService: 'performance' # optional: 'web' | 'headless' | 'aem' | 'performance'
relatedWork: 'static-font-cdn' # optional: 'aem-platform' | 'headless-commerce' | 'static-font-cdn'
---

Write standard Markdown / GFM with fenced code blocks (`ts`, `css`, `bash`, `http`, etc.).
Headings (`##` and `###`) automatically generate the Table of Contents and anchor links.
```

> **Note:** Two full editorial engineering posts are published in the repository (`content/blog/en/static-font-cdn-architecture.mdx` and `content/blog/pt-br/arquitetura-commerce-headless.mdx`). Add new `.mdx` files under `content/blog/en/` or `content/blog/pt-br/` to publish additional articles.

---

## Deploy Flow & Required GitHub Secrets

### Primary Production Deploy (Hostinger Git Integration)

Production deploys automatically on every push to `main` via **Hostinger's native Git integration**:

- **Preset:** `Next.js`
- **Node.js version:** `22.x`
- **Package manager:** `pnpm`
- **Build command:** `pnpm run build`
- **Output directory:** `.next` (Hostinger Node.js Web App preset)
- **Environment variables:** optional — `NEXT_PUBLIC_SITE_URL` (`https://grimmdev.com`) and `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (`https://formspree.io/f/xbgyapql`) already have production defaults in `src/lib/site.ts`. Do **not** set `NEXT_PUBLIC_BASE_PATH` on the root domain.

### GitHub Actions Workflows

Three workflows live under `.github/workflows/`:

1. **`ci.yml`** — Runs `pnpm typecheck`, `pnpm lint`, and `pnpm build` on every push to `main` and every pull request targeting `main`.
2. **`preview.yml`** — On push to any branch other than `main`, builds with `NEXT_PUBLIC_BASE_PATH=/<repo-name>`, writes `out/.nojekyll`, and deploys to **GitHub Pages** for review.
   - Repository requirement: Enable **Settings → Pages → Source: GitHub Actions**.
3. **`deploy.yml`** — **Manual SFTP fallback** (`workflow_dispatch` only). Builds the static export (`out/`) and syncs to Hostinger shared hosting via `wlixcc/SFTP-Deploy-Action@v1.2.6` with `delete_remote_files: true` if you ever switch away from Hostinger's native Git integration.

### Required GitHub Secrets (only if using manual SFTP `deploy.yml`)

Configure these under **Settings → Secrets and variables → Actions → Secrets**:

| Secret             | Required               | Description                                                                               |
| ------------------ | ---------------------- | ----------------------------------------------------------------------------------------- |
| `SFTP_HOST`        | Yes                    | Hostinger SFTP hostname or IP (e.g. `srv123.hstgr.io`)                                    |
| `SFTP_USER`        | Yes                    | Hostinger SFTP username (e.g. `u123456789`)                                               |
| `SFTP_PASSWORD`    | One of password or key | Hostinger SFTP password (if set, takes precedence over SSH key)                           |
| `SFTP_SSH_KEY`     | One of password or key | Private SSH key authorized in Hostinger hPanel                                            |
| `SFTP_PORT`        | Optional               | SFTP port (defaults to `65002`, Hostinger's standard shared-hosting port)                 |
| `SFTP_REMOTE_PATH` | Yes                    | Target directory on Hostinger (e.g. `/home/u123456789/domains/grimmdev.com/public_html/`) |

Optional Actions **Variable** (not secret):

- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — Overrides the default Formspree URL if needed.

> **Hostinger warning:** Because `delete_remote_files: true` cleans `SFTP_REMOTE_PATH` before uploading, keep any host-managed configuration or domain redirects configured in hPanel (or keep `public_html` dedicated to this static bundle).

---

## Assets & Pending Assets

### Logos & Favicons (from `reference/logo/`, used as-is)

- `public/logo/grimm-wordmark-dark.svg`, `grimm-wordmark-light.svg`, `grimm-wordmark-mono-dark.svg`
- `public/logo/grimm-lockup-dark.svg`, `grimm-seal-wax.svg`, `grimm-seal-line.svg`
- `public/favicon.svg`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`, `public/icon-512.png`
- Branded Open Graph images generated at `1200×630`: `public/og-image.png` (EN) and `public/og-image-pt.png` (PT-BR).

### Pending Assets (Stitch Image Replacement Log)

When attempting to download the 5 `lh3.googleusercontent.com/aida/...` image URLs from `reference/home.html` and `reference/trabalhos.html`, Google returned an authenticated sign-in HTML page (`<!doctype html>`) instead of image binaries.

To ensure the production build has zero broken or hotlinked images while matching the brand's woodcut engraving language, bespoke dark woodcut engraving plates were generated, resized, and optimized as local WebP files. If the studio prefers to swap in original Stitch exports or commissioned woodcuts later, replace the files below keeping the same filenames and aspect ratios:

- `public/images/plates/plate-tower-forest.webp` (`640×853`, 3:4) — Hero (`FIG. 01`)
- `public/images/plates/plate-key-candle.webp` (`880×660`, 4:3) — Home Craft section (`FIG. 02`)
- `public/images/plates/plate-aem-armillary.webp` (`880×660`, 4:3) — Work Case I: Global AEM Platform (`FIG. 03`)
- `public/images/plates/plate-commerce-scale.webp` (`880×660`, 4:3) — Work Case II: Headless Commerce (`FIG. 04`)
- `public/images/plates/plate-fonts-compass.webp` (`880×660`, 4:3) — Work Case III: Static Font CDN (`FIG. 05`)
- `public/images/plates/plate-services-lantern.webp` (`1200×675`, 16:9) — Services interlude plate (`FIG. 06`, added to break text as requested)

---

## Architectural Decisions Documented

1. **Separate Root Layouts per Locale (`(en)` and `(pt-br)`):** Using Next.js route groups allows `<html lang="en">` on root English routes and `<html lang="pt-BR">` on Portuguese routes in the exported static HTML, improving accessibility and SEO without needing middleware.
2. **Self-hosted `@fontsource` over `next/font/google`:** `@fontsource/fraunces`, `@fontsource/inter`, and `@fontsource/jetbrains-mono` bundle WOFF2 assets locally from `node_modules` at build time, eliminating both runtime CDN requests and build-time network flakiness against Google Fonts.
3. **`trailingSlash: true` + `assetPath()` helper:** Exporting `/services/index.html`, `/pt-br/servicos/index.html`, etc. guarantees clean URLs on both Hostinger Apache shared hosting and GitHub Pages. All `public/` image/SVG references pass through `assetPath()` so `NEXT_PUBLIC_BASE_PATH` works cleanly on GitHub Pages previews.
4. **WCAG AA Contrast Tuning for Muted Mono Labels:** Kept the exact 5-color palette (`#0A0A0B`, `#EDE6DA`, `#D9A441`, `#8A1F2D`, `#5A6650`) and elevated the subtle caption tone (`--grimm-bone-subtle`) to `#969086` (~5.8:1 contrast on `#121214`) so even 12px mono captions pass WCAG AA comfortably.
5. **Blog Language Switcher Fallback:** On blog post pages, the `EN | PT` header switcher checks `translationSlug` in frontmatter; if no direct translation exists, it links cleanly to the target locale's blog index (`/blog/` or `/pt-br/blog/`) so the switcher never hits a 404.
6. **Honest Copy & Form UX:** Removed response-time promises from the contact confirmation message, added clear next-step copy (`We reply from contato@grimmdev.com`) with a button back to Home, clickable direct email fallback on error, and explicit `Problem`, `Architecture`, and `Stack` blocks on Work cases.
7. **Security Headers (Dual Layer):** Set `poweredByHeader: false` and security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`) in both `next.config.ts` (for Hostinger Node.js Web App hosting) and `public/.htaccess` (exported to `out/.htaccess` for Apache static hosting), preserving any host-managed `Content-Security-Policy` without conflict.
8. **Lightweight Tiled Paper Grain & LCP Tuning:** Replaced full-viewport SVG `<feTurbulence>` filter rasterization with a small tiled CSS `data:image/svg+xml` noise background and resized the hero plate to `640×853` WebP to minimize mobile paint cost and maximize Lighthouse Performance.
9. **Dedicated Service Pages, Schema & Bilingual 404:** Added 8 localized service pages (4 EN + 4 PT-BR) with `Service` JSON-LD and `hreflang` pairing, upgraded `Organization` JSON-LD (`email`, `areaServed`, `knowsAbout`), and added localized EN/PT-BR 404 pages routed via `.htaccess`.
10. **SEO & GEO Optimization (EN + PT-BR):**
    - **Keyword-Led Titles & Meta Descriptions:** Rewrote titles and 140–160 character meta descriptions for Home, all 8 service pages, Services index, and How We Work in both EN and PT-BR, putting primary keywords first and keeping `| Grimm` at the end.
    - **Editorial GEO Definitions:** Added concise, plain-language factual definition leads right after the hero on every service page in both locales for clear AI citation and reader orientation.
    - **Expanded Service FAQs + `FAQPage` JSON-LD:** Expanded every service page FAQ to 5 real questions (definition/comparison, fit, process, cost drivers without invented prices, and how to start—including honest comparisons such as theme vs. headless, classic AEM vs. Edge Delivery, static export vs. SSR, and audit vs. rebuild) backed by `FAQPage` JSON-LD on all 8 service pages and both How We Work pages.
    - **`/llms.txt`:** Added a static `public/llms.txt` (exported to `out/llms.txt`) with a factual bilingual (EN + PT-BR) summary of Grimm, services, work cases, engagement model, blog, and contact links.
    - **Structured Internal Linking:** Connected blog posts (`relatedService` / `relatedWork` frontmatter + inline links), service pages (related work case + contact), work cases (related service page), and Home table of contents using descriptive keyword-rich anchor text.
    - **Descriptive Plate Alt Text:** Reviewed and updated `alt` attributes on all 6 woodcut engraving plates across EN and PT-BR to honestly reflect each plate's visual details and service context without keyword stuffing.
    - **Complete Structured Data:** Verified valid JSON-LD across all relevant pages: `Organization` (with `name`, `url`, `ImageObject` `logo`, `email`, `PostalAddress` in Porto Alegre, `areaServed` Brazil & Worldwide, and `knowsAbout`) + `WebSite` on Home, `Service` + `FAQPage` + `BreadcrumbList` on service pages, `FAQPage` + `BreadcrumbList` on How We Work, `CreativeWork` + `BreadcrumbList` on work cases, `BlogPosting` + `BreadcrumbList` on blog posts, and `BreadcrumbList` on index/contact pages.
