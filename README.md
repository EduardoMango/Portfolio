# Eduardo Mango — Portfolio

Minimalist, dark-mode-only personal portfolio for **Eduardo Mango** (Backend Software Engineer · Java & Spring Boot), built with **Astro**, **Tailwind CSS**, and **TypeScript**, and deployed to **eduardomango.com.ar** via **Cloudflare Workers with Static Assets**.

## Features

- **Obsidian Minimalist Aesthetic** — Monochrome X/Grok-inspired palette (`#000000` canvas, `1px` `#1F1F23` hairlines, self-hosted `Inter` and `JetBrains Mono` fonts, zero external CDN requests or analytics).
- **Interactive Neural-Network Canvas** — Full-viewport HTML5 2D `<canvas>` where a dense monochrome web of hairline connections spawns around the cursor with gentle antigravity repulsion, smooth scroll attenuation past the Hero, tab-visibility pausing, and `prefers-reduced-motion` support.
- **Single-Route Vertical Flow** — Full-viewport Hero transitioning into a sticky left sidebar (identity, active scroll-spy navigation, social links, copy-email button, language toggle, CV download) and scrolling right content column.
- **Zero-Permission Bilingual Support (`EN` / `ES`)** — Auto-detects browser language (`navigator.languages`, defaulting to English), persists manual toggles in `localStorage`, updates page metadata without flash, and swaps the direct CV PDF download link to match the active language.
- **Optimized Local Assets** — WebP screenshots for live/UI projects and a custom dark SVG architecture diagram for `PriceTracker`.
- **Privacy & Performance** — No phone number in public HTML, no contact form, no cookies, no tracking scripts, ~2.8 KB gzipped client JavaScript.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static output)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/vite`)
- **Language:** TypeScript (strict mode)
- **Fonts:** `@fontsource/inter`, `@fontsource/jetbrains-mono`
- **Hosting:** [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/)

## Project Structure

```text
├── assets/
│   ├── project-screenshots/   # Original high-resolution project screenshots
│   └── projects/              # Source SVG diagram (pricetracker.svg)
├── docs/
│   ├── ARCHITECTURE.md        # Technical architecture & Cloudflare notes
│   ├── CONTENT.md             # Locked bilingual copy & verified metrics
│   └── SCOPE.md               # Product scope & exclusions
├── public/
│   ├── cv/                    # Language-synced downloadable PDFs (EN / ES)
│   ├── projects/              # Optimized WebP images & pricetracker.svg
│   └── favicon.svg
├── src/
│   ├── components/            # Astro UI sections & navigation
│   ├── data/content.ts        # Typed bilingual content dictionary
│   ├── layouts/Layout.astro   # HTML shell, SEO/OG metadata, pre-paint i18n
│   ├── pages/index.astro      # Single route (/)
│   ├── scripts/               # Canvas, i18n, scroll-spy, email copy
│   └── styles/global.css      # Tailwind v4 theme tokens & utilities
├── DESIGN.md                  # Obsidian design system specification
├── astro.config.mjs
└── wrangler.jsonc             # Cloudflare Workers Static Assets config
```

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Type-check and build static output to ./dist
npm run build

# Preview production build locally
npm run preview
```

## Deployment (Cloudflare Workers Static Assets)

`wrangler.jsonc` is configured to serve `./dist` with observability enabled and a custom domain route for `eduardomango.com.ar`.

### Manual deploy

```bash
npx wrangler login   # first time only
npm run deploy       # runs type-check, build, and wrangler deploy
```

### Automatic deploy (GitHub Actions)

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds `./dist` and deploys using the project-pinned Wrangler version.

Configure these two repository secrets in **GitHub → Settings → Secrets and variables → Actions**:

1. `CLOUDFLARE_ACCOUNT_ID` — found on the right sidebar of your Cloudflare Dashboard (or via `npx wrangler whoami`).
2. `CLOUDFLARE_API_TOKEN` — create an API token in **Cloudflare Dashboard → My Profile → API Tokens → Create Token** using the **Edit Cloudflare Workers** template (or custom permissions: **Account → Workers Scripts: Edit**, **Account → Account Settings: Read**, and **Zone → Workers Routes: Edit** scoped to `eduardomango.com.ar`).

Make sure the `eduardomango.com.ar` zone is active on your Cloudflare account so the custom domain route binds cleanly on deploy.

## Documentation

- [DESIGN.md](DESIGN.md) — Design tokens, typography, layout rhythm, and guardrails
- [docs/SCOPE.md](docs/SCOPE.md) — Project scope, feature checklist, and exclusions
- [docs/CONTENT.md](docs/CONTENT.md) — Bilingual copy source of truth
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Implementation and deployment architecture
