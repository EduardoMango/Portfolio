# Scope & Architecture — Eduardo Mango Portfolio

## 1. Objective
Personal portfolio for **Eduardo Mango** (Backend Software Engineer — Java & Spring Boot), deployed to **eduardomango.com.ar** via **Cloudflare Workers with Static Assets**.

Design goal: **sleek, ultra-minimalist, dark-mode-only**, inspired by the crisp monochrome aesthetic of X / Grok. The site communicates engineering rigor, clarity, and maintainability — not flashy frontend gimmicks.

## 2. Structural References
- **Design Inspirations**:
  - Full-viewport opening **Hero** section (`100svh`) with a subtle interactive `<canvas>` connecting-dots neural-network spotlight and gentle antigravity repulsion.
  - Single-route vertical scroll experience (no redirects or multi-page routing).
  - Two-column desktop layout after the Hero: **sticky left column** (identity, section navigation with active hairline indicator, social links, CV download, language toggle) + **scrolling right column**.
  - **Experience timeline** layout: date range + role/institution/highlights/stack tags, with subtle hover focus on list items on desktop.

## 3. In Scope (v1 — Locked)
- **Single route (`/`)** with smooth anchor scrolling (`#hero`, `#about`, `#experience`, `#projects`, `#stack`, `#education`).
- **Bilingual support (`EN` / `ES`)**:
  - Automatic initial detection using `navigator.languages` / `navigator.language` (zero browser permissions requested).
  - Matches `es*` → Spanish (`ES`); fallback → English (`EN`).
  - Manual `EN | ES` toggle persisted in `localStorage` so explicit user choice overrides auto-detection.
  - Updates `<html lang>`, `<title>`, meta description, all UI copy, and the CV download target.
- **Language-synced direct CV download**:
  - `EN` active → direct download (`download` attribute) of `/cv/eduardo-mango-cv-en.pdf`.
  - `ES` active → direct download (`download` attribute) of `/cv/eduardo-mango-cv-es.pdf`.
- **Hero + Sticky 2-Column Flow**:
  - Hero occupies `100svh` with neutral location eyebrow (`Mar del Plata, Argentina` — no availability badge), display name, role, concise line, primary/secondary pill CTAs, subtle scroll cue, and top-right `EN | ES` toggle.
  - Scrolling past the Hero enters the sticky 2-column content layout while the fixed canvas smoothly dims (~30–35% of Hero intensity) behind the content.
- **Sections**:
  1. Hero (`#hero`)
  2. About (`#about`) — first-person, 3 short paragraphs (Java/Spring Boot, teaching at UTN & Instituto Hilet, spec-driven AI-assisted engineering with human review).
  3. Experience Timeline (`#experience`) — ordered with shipped software first: Independent Software Developer (`Ongoing` / `En curso`) → Instituto Hilet → UTN.
  4. Selected Projects (`#projects`) — ordered by impact/status: `Ecoe-Practice` → `SysAssistant` → `PriceTracker` → `Vado` → `GameScope`. Every card includes a `16:10` visual frame (screenshots for `Ecoe-Practice`, `SysAssistant`, `Vado`, `GameScope`; minimalist dark architecture diagram for `PriceTracker`).
  5. Stack & Engineering Practices (`#stack`) — concise grouped rows, no progress bars or icon walls.
  6. Education & Certifications (`#education`) — compact block.
  7. Minimal Footer — closing line, contact links, stack/hosting credit.
- **Public Contact Channels**:
  - Email (`eduardomango08@gmail.com`) with **click-to-copy + subtle `"Copied"` / `"Copiado"` tooltip** alongside a `mailto:` link.
  - LinkedIn (`https://www.linkedin.com/in/eduardo-mango`).
  - GitHub (`https://github.com/EduardoMango`).
  - Direct language-synced CV PDF download.

## 4. Explicitly Out of Scope (v1)
- **No phone number** displayed anywhere in public HTML (kept only inside the downloadable CV PDFs).
- **No contact form** or server-side mail backend.
- **No analytics or external tracking scripts** (zero cookies, zero banners, pure static site).
- **No light mode** (dark mode only).
- **No availability status badge** in the Hero.
- **No skill percentages, progress bars, or giant logo pyramids**.
- **No secondary routes** (`/archive`, `/projects/:slug`, `/blog`).
- **No Writing / Blog section** (can be revisited later if articles exist).
- **No decorative easter eggs** or noisy animations.

## 5. Interactive Canvas Specification
- Lightweight HTML5 2D `<canvas>` fixed behind page content (`pointer-events: none`).
- Sparse monochrome nodes connected by faint hairline edges within a connection radius.
- **Pure antigravity repulsion**: nodes within pointer influence radius accelerate smoothly away from the cursor and ease back to calm ambient drift. No cursor-to-node lines.
- **Scroll-aware attenuation**: visible across the entire page, smoothly attenuating to ~30–35% of Hero intensity once scrolled into the 2-column content section.
- Adaptive performance: lower node count on mobile viewports, `devicePixelRatio` capped at `2`, `requestAnimationFrame` paused when tab is hidden (`visibilitychange`).
- Accessibility: respects `prefers-reduced-motion: reduce` (renders a static, faint constellation instead of continuous motion).

## 6. Tech Stack & Deployment (Locked)
- **Framework**: **Astro** + **Tailwind CSS** + **TypeScript** (static output, minimal client-side JS).
- **Hosting & Domain**: **Cloudflare Workers with Static Assets** serving `eduardomango.com.ar` (see `docs/ARCHITECTURE.md`).
- **SEO & Accessibility**: Open Graph / Twitter Card tags, canonical URL, favicon, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), WCAG AA+ contrast.
- **Repository Hygiene**: Third-party inspiration HTML snapshots and duplicate root PDFs are removed from Git before publishing; local design mockups live in `.gitignore`d `docs/references/`.

## 7. Media Assets Status
- [x] Real screenshots added to `assets/project-screenshots/` for `Ecoe-Practice` (`ECOE-MASTER.png`), `SysAssistant` (`SysAssistant.png`), `Vado` (`Vado.png`), and `GameScope` (`Gamescope.jpg`).
- [x] Minimalist obsidian dark `16:10` architecture diagram created at `assets/projects/pricetracker.svg` (derived from the real `PriceTracker` README).
