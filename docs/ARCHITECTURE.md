# Technical Architecture — Eduardo Mango Portfolio

## 1. Stack Summary
- **Framework**: Astro (static output — `output: 'static'`)
- **Styling**: Tailwind CSS
- **Language**: TypeScript (strict mode)
- **Fonts**: Self-hosted or Google Fonts (`Inter` + `JetBrains Mono`) — self-hosted via `@fontsource` preferred to keep external requests at zero
- **Hosting**: Cloudflare Workers with Static Assets (`eduardomango.com.ar`)
- **Analytics / Tracking**: None (v1)

## 2. Planned Directory Structure
*(Created during implementation, after Stitch design approval.)*

```text
/
├── docs/
│   ├── SCOPE.md
│   ├── CONTENT.md
│   └── ARCHITECTURE.md
├── DESIGN.md
├── public/
│   ├── cv/
│   │   ├── eduardo-mango-cv-en.pdf
│   │   └── eduardo-mango-cv-es.pdf
│   ├── projects/                # Final optimized WebP/SVG assets
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AntigravityCanvas.astro   # Canvas mount + client TS module
│   │   ├── Hero.astro
│   │   ├── Sidebar.astro             # Sticky left column (desktop)
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Projects.astro
│   │   ├── Stack.astro
│   │   ├── Education.astro
│   │   ├── Footer.astro
│   │   ├── LangToggle.astro
│   │   └── diagrams/                 # Minimalist dark SVG diagram (PriceTracker)
│   ├── data/
│   │   └── content.ts                # Typed bilingual dictionary (EN / ES) from CONTENT.md
│   ├── layouts/
│   │   └── Layout.astro              # <head>, SEO/OG tags, pre-paint lang detection script
│   ├── pages/
│   │   └── index.astro               # Single route (/)
│   ├── scripts/
│   │   ├── antigravity-canvas.ts     # Repulsion physics + scroll attenuation
│   │   ├── i18n.ts                   # Language toggle, DOM updates, CV href swap
│   │   ├── nav-spy.ts                # IntersectionObserver active anchor state
│   │   └── copy-email.ts             # Click-to-copy email + tooltip feedback
│   └── styles/
│       └── global.css                # Tailwind directives + DESIGN.md CSS variables
├── wrangler.jsonc                    # Cloudflare Workers Static Assets config
└── astro.config.mjs
```

## 3. Client-Side Modules

### 3.1 Zero-Permission Bilingual i18n (`i18n.ts`)
- A tiny inline script in `<head>` runs before first paint to prevent language flash:
  1. Checks `localStorage.getItem('lang')` (`'en' | 'es'`).
  2. If unset, inspects `navigator.languages?.[0] ?? navigator.language`. If it starts with `'es'`, selects `'es'`; otherwise `'en'`.
  3. Sets `document.documentElement.lang` and `data-lang` attribute on `<html>`.
- Content elements use `data-i18n` keys (or CSS visibility synced to `html[data-lang="en"|"es"]` so Astro renders **both** languages statically into HTML — zero layout shift, works instantly with zero network fetches!).
  - **Recommended approach**: Render localized spans/attributes statically with `html[data-lang]` switching or minimal hydration script updating:
    - `<title>` and `<meta name="description">`
    - CV download anchor `href` (`/cv/eduardo-mango-cv-en.pdf` vs `/cv/eduardo-mango-cv-es.pdf`) and `download` filename
    - Active state on `EN | ES` toggle buttons

### 3.2 Antigravity Canvas (`antigravity-canvas.ts`)
- Pure HTML5 2D `<canvas>` (`position: fixed; inset: 0; pointer-events: none; z-index: 0`).
- **Node graph**:
  - Density scaled by viewport area (e.g., ~`70–95` nodes on desktop, ~`30–40` on mobile).
  - Edges drawn between pairs closer than `connectionRadius` (~`130px` desktop) with linear alpha falloff.
- **Physics**:
  - Base calm drift velocity per node + gentle boundary bounce/wrap.
  - Pure radial repulsion inside `mouseRadius` (~`150px`): pushes nodes smoothly away from cursor with damping back toward natural velocity. No tether lines to the cursor.
- **Scroll attenuation**:
  - Tracks scroll ratio against Hero height (`100svh`): canvas opacity interpolates cleanly from `1.0` (subtle resting alpha) in the Hero down to `~0.32` behind the 2-column reading area.
- **Performance & Accessibility**:
  - `devicePixelRatio` capped at `2`.
  - Pauses animation loop on `document.hidden` (`visibilitychange`).
  - `prefers-reduced-motion: reduce` draws a single static frame and cancels the RAF loop.

### 3.3 Navigation Scroll Spy (`nav-spy.ts`)
- Uses `IntersectionObserver` across `#about`, `#experience`, `#projects`, `#stack`, `#education` to toggle the active hairline indicator inside the sticky sidebar.

### 3.4 Email Copy + Download (`copy-email.ts`)
- Uses `navigator.clipboard.writeText('eduardomango08@gmail.com')` with graceful fallback and shows a temporary `"Copied"` / `"Copiado"` tooltip (`1800ms`).
- Retains a standard `mailto:eduardomango08@gmail.com` link for native mail clients.

## 4. Cloudflare Workers Static Assets Deployment
When bootstrapping the Astro project:
- Generate `wrangler.jsonc` using the current compatibility date and Wrangler static assets configuration (verify latest Cloudflare docs and `wrangler` CLI schema at setup time):
  - `assets.directory`: `./dist`
  - Custom domain / route bound to `eduardomango.com.ar`
  - `observability.enabled`: `true` and `observability.traces.enabled`: `true` (per Cloudflare Workers defaults)
- Because the portfolio is 100% static with no SSR bindings or secrets, Cloudflare serves `./dist` directly at the edge with zero cold starts and zero external tracking scripts.
- Run `wrangler types` only if bindings/Worker code are ever added later.
