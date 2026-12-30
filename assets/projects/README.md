# Project Assets (`assets/projects/` & `assets/project-screenshots/`)

Current verified assets ready for the Astro build (will be copied/optimized into `public/projects/` during scaffolding):

| Project | Current File | Type |
|---|---|---|
| Ecoe-Practice | `assets/project-screenshots/ECOE-MASTER.png` | Real app screenshot (`light` UI — subtle resting dim applied on dark canvas) |
| SysAssistant | `assets/project-screenshots/SysAssistant.png` | Real extension login UI screenshot (`dark`, zero PII) |
| PriceTracker | `assets/projects/pricetracker.svg` | Minimalist obsidian dark architecture diagram (`1200×750`, derived from real README) |
| Vado | `assets/project-screenshots/Vado.png` | Real frontend UI screenshot (`light` UI — subtle resting dim applied on dark canvas) |
| GameScope | `assets/project-screenshots/Gamescope.jpg` | Real app screenshot (`dark` UI) |

## Spec Notes
- Aspect ratio in cards: `16:10` (`object-cover` with crisp `1px #1F1F23` border).
- Convert heavy PNGs (`SysAssistant.png` ~1.7MB, `ECOE-MASTER.png`, `Vado.png`) to optimized `.webp` during the Astro build/asset prep step.
