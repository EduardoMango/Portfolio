# DESIGN.md — Eduardo Mango Portfolio

> **Design Direction:** Obsidian Minimalist Engineering  
> **Inspiration:** X / Grok pitch-black minimalism × Brittany Chiang sticky split-column structure × subtle antigravity neural-network canvas backdrop.  
> **Mode:** Dark mode only. Single-route vertical scroll. Zero visual noise.

---

## 1. Visual Philosophy & Tone

This portfolio represents a **Backend Software Engineer** focused on Java, Spring Boot, software architecture, and distributed systems — not a visual effects agency. Every design decision must communicate **precision, restraint, and technical credibility**.

- **Obsidian surfaces**: True/near-black backgrounds (`#000000` / `#08080A`) separated by crisp `1px` hairline borders (`#1F1F23`), never heavy drop shadows or glowing neon boxes.
- **Monochrome-first hierarchy**: Contrast is carried by crisp off-white typography (`#F4F4F5` / `#FFFFFF`), zinc secondary copy (`#A1A1AA`), and fine spacing — not loud color splashes.
- **Subtle living geometry**: A delicate, low-opacity neural node-mesh canvas runs behind the viewport and softly repels from the cursor ("antigravity" drift). It should feel engineered and calm, like technical telemetry at rest.
- **Zero fluff**: No glassmorphism overload, no purple/pink AI gradients, no glowing orbs, no giant skill logo grids, no percentage bars, no contact forms, no clutter.

---

## 2. Color Tokens

### Surfaces & Borders
| Token | Hex | Usage |
|---|---|---|
| `--bg-canvas` | `#000000` | Root page background (Hero, base canvas) |
| `--bg-surface` | `#0A0A0C` | Subtle elevated surfaces (e.g., project image frame backing, mobile sticky header blur) |
| `--bg-surface-hover` | `#111114` | Card hover surface (desktop Experience & Project rows) |
| `--bg-glass-header` | `rgba(0, 0, 0, 0.72)` | Sticky mobile section header / top-right utility bar with `backdrop-filter: blur(12px)` |
| `--border-hairline` | `#1F1F23` | Default `1px` structural dividers, card borders, timeline spine |
| `--border-hover` | `#3F3F46` | Hovered card border, active button outline, image frame hover |
| `--border-strong` | `#E4E4E7` | Primary monochrome button / focused indicator |

### Typography Colors
| Token | Hex | Usage |
|---|---|---|
| `--text-primary` | `#F4F4F5` | Headings, name, active nav items, emphasized inline words |
| `--text-secondary` | `#A1A1AA` | Body paragraphs, role descriptions, muted icon defaults |
| `--text-tertiary` | `#71717A` | Dates, section labels, inactive nav text, footer metadata |
| `--text-inverse` | `#000000` | Text inside solid white/light primary CTA buttons |

### Accents & Status (Ultra-Restrained)
| Token | Hex | Usage |
|---|---|---|
| `--accent-primary` | `#FFFFFF` | Primary interactive CTA fill, active hairline indicator, hovered links |
| `--accent-subtle` | `rgba(255, 255, 255, 0.06)` | Tech pill background fill |
| `--accent-subtle-border` | `rgba(255, 255, 255, 0.12)` | Tech pill hairline border |
| `--status-live` | `#22C55E` | Tiny `6px` dot **only** next to "Live" badge (`Ecoe-Practice`) |
| `--status-dev` | `#A1A1AA` | Tiny `6px` dot next to "In Development" (`Vado`) |
| `--canvas-node` | `rgba(244, 244, 245, 0.28)` | Particle dots in the antigravity neural canvas |
| `--canvas-edge` | `rgba(161, 161, 170, 0.10)` | Connecting hairline lines between nearby canvas nodes |

---

## 3. Typography System

Use a crisp neo-grotesk sans paired with a technical monospace for dates, tags, and micro-labels (mirrors X/Grok + modern developer tooling).

### Font Choice (Locked)
- **Sans Family (`--font-sans`)**: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`.
- **Mono Family (`--font-mono`)**: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`.

### Type Scale
| Role | Font | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| Hero Display (`h1`) | Sans | `clamp(2.75rem, 6vw, 4.75rem)` | `600` | `1.04` | `-0.04em` |
| Hero Subtitle | Sans | `clamp(1.125rem, 2vw, 1.5rem)` | `400` | `1.4` | `-0.015em` |
| Sidebar Name | Sans | `2rem` (`32px`) | `600` | `1.15` | `-0.03em` |
| Sidebar Role | Sans | `1.05rem` (`17px`) | `500` | `1.4` | `-0.01em` |
| Section Label (uppercase) | Mono | `0.75rem` (`12px`) | `500` | `1.4` | `0.12em` |
| Card Title (`h3`) | Sans | `1.05rem` (`17px`) | `500` | `1.35` | `-0.01em` |
| Body Copy | Sans | `0.95rem` (`15.2px`) | `400` | `1.65` | `0` |
| Description / Secondary | Sans | `0.875rem` (`14px`) | `400` | `1.6` | `0` |
| Dates / Meta / Badges | Mono | `0.75rem` (`12px`) | `400–500` | `1.4` | `0.03em` |
| Tech Pill | Mono | `0.7rem` (`11.2px`) | `400` | `1.2` | `0.02em` |

---

## 4. Layout & Spatial Architecture

### Page Grid & Breakpoints
- **Max container width**: `1200px` centered, horizontal padding: `24px` (mobile), `48px` (tablet), `64px` (desktop).
- **Vertical rhythm**: generous negative space between major sections (`96px` mobile / `144px` desktop).

### Part A — Full-Viewport Hero (`#hero`, `min-height: 100svh`)
- Interactive `<canvas>` fills the background edge-to-edge behind ultra-clean typography.
- **Top bar (minimal, floating)**: Left: optional subtle brand mark `EM` or `eduardomango.com.ar` in mono (`12px`, `--text-tertiary`). Right: crisp segmented `EN | ES` language toggle + optional subtle `Resume ↓` link.
- **Center / Left-aligned Hero content** (inside `max-w-1200px` container):
  - Subtle mono eyebrow: `Mar del Plata, Argentina` (neutral, timeless — no availability badge)
  - Display `h1`: `Eduardo Mango`
  - Role line: `Backend Software Engineer` (`--text-secondary`)
  - Concise 1–2 line summary (`max-width: 560px`, `--text-secondary`)
  - Clean action row:
    - Primary button (solid `#FFFFFF`, `#000000` text, pill or `8px` radius): `Explore work ↓`
    - Secondary button (`1px solid #2E2E33`, transparent/obsidian fill, `#F4F4F5` text): `Download CV`
- **Bottom scroll cue**: minimal vertical hairline animated gently downward (no bouncing cartoons).

### Part B — Sticky 2-Column Content Layout (`lg: >= 1024px`)
Transitions seamlessly below the Hero on the same page (`/`).

- **Left Column (`width: 40%`, `position: sticky; top: 0; max-height: 100vh`)**:
  - Top padding `96px`, bottom padding `64px`, `flex-direction: column; justify-content: space-between`.
  - Top block:
    - Name (`Eduardo Mango`)
    - Role (`Backend Software Engineer`)
    - 1-line descriptor (`Java, Spring Boot & clean architecture.`)
    - Anchor navigation (`About`, `Experience`, `Projects`, `Stack`, `Education`) with a horizontal hairline indicator (`w-6` inactive → `w-12` `#F4F4F5` active/hover) + crisp text transition.
  - Bottom block:
    - Social row: GitHub icon, LinkedIn icon, Email icon (`20px` crisp outline/solid glyphs in `--text-tertiary`, hover `#FFFFFF`).
    - Compact utility row: `EN | ES` toggle + `CV (PDF) ↗` link, styled as quiet mono controls.

- **Right Column (`width: 60%`, `padding-top: 96px; padding-bottom: 96px`)**:
  1. **About (`#about`)**: 3 crisp paragraphs, `max-width: 62ch`, strong subtle emphasis on key entities (`Java`, `Spring Boot`, `UTN`, `Instituto Hilet`) in `#F4F4F5`.
  2. **Experience (`#experience`)**: Clean vertical **timeline**:
     - Optional razor-thin `1px` vertical hairline spine (`#1F1F23`) on desktop with tiny hollow/filled node dots.
     - Each entry uses a 2-subcolumn grid (`date` left ~28%, `content` right ~72%).
     - Subtle hover container (`#111114`, `1px solid #26262B`, `10px` radius); on desktop hover of the list, non-hovered siblings gently dim to `opacity: 0.55`.
     - Includes sub-roles (UTN Adjunct / Teaching Assistant), concise impact bullets or paragraph, and mono tech pills.
  3. **Projects (`#projects`)**: All 5 CV projects ordered by impact/status (`Ecoe-Practice` → `SysAssistant` → `PriceTracker` → `Vado` → `GameScope`) as refined horizontal cards:
     - Desktop layout: left thumbnail frame (`16:10`, ~`168px–192px` wide, `8px` radius, `1px solid #1F1F23`, `object-cover` with slight grayscale/dim resting state transitioning cleanly to full clarity on hover) + right text stack (title with `↗` icon if linked, compact mono status badge, subtitle, concise description, mono tech pills).
     - App screenshots (`Ecoe-Practice`, `SysAssistant`, `Vado`, `GameScope`) and a minimalist dark-background architecture diagram (`PriceTracker`) occupy the `16:10` frames.
     - Mobile layout: thumbnail above text (`w-full aspect-[16/10]`).
     - Verified links: `Ecoe-Practice` (`https://app.eduardomango.com.ar`), `PriceTracker` (`https://github.com/EduardoMango/PriceTracker`), `GameScope` (`https://github.com/EduardoMango/GameScopeAPI`); `SysAssistant` marked pilot/internal; `Vado` marked in development.
  4. **Stack & Practices (`#stack`)**:
     - Clean key/value hairline-separated rows split into `CORE STACK` (Backend & Core, Architecture, Testing & DevOps, **Practices** as a matching full-width row) and `ADDITIONAL & WORKING KNOWLEDGE` (Other Languages, Frontend & Mobile, Integration/Data/Cloud, AI-Assisted Engineering). No cramped floating footer paragraph.
  5. **Education, Certifications & Languages (`#education`)**:
     - Compact hairline rows (`2024` left, title + institution right), followed by a matching final hairline row for **Languages** (`Spanish (native) · English (C1)`).
  6. **Footer**:
     - Top `1px solid #1F1F23` divider.
     - Quiet mono/sans metadata line referencing Cloudflare deployment & `eduardomango.com.ar`, plus quick repeat links (`GitHub`, `LinkedIn`, `Email`, `CV`).

### Mobile & Tablet (`< 1024px`)
- Single stacked column.
- Hero keeps full readable layout with buttons wrapping cleanly.
- Below Hero, the Left Column becomes a compact intro header, and each section shows a **sticky frosted section bar** (`rgba(0,0,0,0.72)` + `backdrop-blur-md` + `1px` bottom border `#1F1F23`) with the uppercase mono section title.

---

## 5. Component Specifications

- **Primary button** (`9999px` pill, X/Grok style): Background `#FFFFFF`, Text `#000000`, Height `40px`, Padding `0 20px`. Hover: `#E4E4E7`, transition `150ms ease`.
- **Secondary / Ghost button** (`9999px` pill): Background `rgba(255,255,255,0.03)`, Border `1px solid #27272A`, Text `#F4F4F5`. Hover: Background `rgba(255,255,255,0.08)`, Border `#3F3F46`.

### Language Switcher (`EN | ES`)
- Minimal pill container: `1px solid #1F1F23`, `bg: #0A0A0C`, padding `2px`, mono `11px`.
- Active option: `bg: #1F1F23`, text `#FFFFFF`.
- Inactive option: transparent, text `#71717A`, hover `#D4D4D8`.

### Tech Pill
- Height: `24px`, Padding: `0 10px`, Radius: `9999px`.
- Background: `rgba(255,255,255,0.05)`, Border: `1px solid rgba(255,255,255,0.10)`.
- Text: `#D4D4D8`, `JetBrains Mono`, `11.2px`.

### Status Badge (Projects)
- Inline mono text (`11px`, uppercase, `tracking: 0.08em`, `#A1A1AA`) preceded by a subtle `6px` dot:
  - `Live` / `En vivo`: `#22C55E` dot (no glowing blur, flat crisp dot).
  - `In Development` / `En desarrollo`: `#A1A1AA` dot.
  - `Public Repo` / `Internal`: plain subtle text badge with hairline border or no dot.

### Project Image Slot
- Aspect ratio locked to `16:10`.
- Resting state: `border: 1px solid #1F1F23`, subtle `brightness(0.88) contrast(1.04)`.
- Hover state: `border-color: #3F3F46`, `brightness(1)`, smooth `200ms ease`.
- Fallback placeholder (before screenshots are added): `#0D0D10` dark card with faint technical grid pattern and centered mono label (e.g., `ecoe-practice.webp` or subtle architecture node glyph).

---

## 6. Motion & Micro-interactions

- **Interactive Canvas (Locked)**: Pure antigravity radial repulsion — nodes gently push away from the cursor and drift smoothly back to ambient motion. No cursor-to-node tether lines. Remains fixed behind the entire page: full subtle contrast in the Hero, smoothly dimmed (~30–35% of base opacity) when scrolled past the Hero into the 2-column content for effortless reading. Respects `prefers-reduced-motion: reduce` (static constellation).
- **Transitions**: Fast, crisp, engineered (`150ms–220ms`, `cubic-bezier(0.2, 0, 0, 1)`).
- **Active Nav Spy**: IntersectionObserver updates active hairline indicator smoothly as the user scrolls through sections.
- **Reveal Animations**: Very subtle opacity/Y-shift (`10px`) on initial viewport entry — never slow, theatrical, or blocking readability.
- **External link arrow (`↗`)**: Shifts `translate(2px, -2px)` on hover.
- **Email Interaction**: Provides both `mailto:` action and click-to-copy button with subtle mono `"Copied"` / `"Copiado"` tooltip feedback (`1.8s` auto-dismiss).
- **CV Download Button**: Uses `download` attribute pointing directly to the PDF matching the active language (`eduardo-mango-cv-en.pdf` or `eduardo-mango-cv-es.pdf`).
- **Project Cards**: All 5 projects use `16:10` frames — real screenshots for apps (`Ecoe-Practice`, `SysAssistant`, `Vado`, `GameScope`) and a minimalist dark-surface SVG/WebP architecture diagram for `PriceTracker`.

---

## 7. Do's & Don'ts (Guardrails for Stitch & Implementation)

### DO
- Keep backgrounds near-pure black (`#000000` / `#0A0A0C`) with crisp `1px` `#1F1F23` hairlines.
- Use high-contrast monochrome typography and generous negative space.
- Treat the canvas animation as atmospheric texture, never foreground competition.
- Prioritize scannability: short paragraphs, clear date column, consistent pill rhythm.
- Ensure seamless parity in text length between English and Spanish layouts.

### DON'T
- **Do NOT** use neon cyan, magenta, purple, or rainbow "AI" gradients.
- **Do NOT** add glassmorphic card clutter or thick glowing shadows.
- **Do NOT** add a contact form, phone number, skill percentage bars, or giant technology logo grids.
- **Do NOT** invent metrics, testimonials, fake repo star counts, or unverified GitHub links.
- **Do NOT** introduce secondary routes or drop the sticky left sidebar structure on desktop.
