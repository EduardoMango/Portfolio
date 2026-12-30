# Bilingual Content Specification — Eduardo Mango Portfolio

All content is derived directly from:
- `Eduardo_Mango_Backend_Software_Engineer.pdf` (EN)
- `Eduardo Mango - Ingeniero de Software Backend (ES).pdf` (ES)
- Verified project metrics & clarifications provided directly by Eduardo Mango.

Status: **Locked & recruiter-audited — ready for Stitch & implementation.**

---

## Language Behavior
- Detect automatically via `navigator.languages` / `navigator.language`:
  - Matches `es` / `es-*` → Spanish (`es`)
  - Fallback → English (`en`)
- Manual toggle (`EN | ES`) overrides and saves to `localStorage`.
- No browser permission prompts.

---

## Metadata & Links
- **Name**: Eduardo Mango
- **Domain**: `https://eduardomango.com.ar`
- **Location**: Mar del Plata, Argentina
- **Email**: `eduardomango08@gmail.com` *(with `mailto:` + click-to-copy tooltip)*
- **LinkedIn**: `https://www.linkedin.com/in/eduardo-mango`
- **GitHub**: `https://github.com/EduardoMango`
- **Phone**: *Intentionally excluded from the public web page.*
- **CV PDF (EN)**: `/cv/eduardo-mango-cv-en.pdf` *(source: `Eduardo_Mango_Backend_Software_Engineer.pdf`, direct `download`)*
- **CV PDF (ES)**: `/cv/eduardo-mango-cv-es.pdf` *(source: `Eduardo Mango - Ingeniero de Software Backend (ES).pdf`, direct `download`)*

### `<title>` & Meta Description
- **EN Title**: `Eduardo Mango — Backend Software Engineer`
- **EN Description**: `Backend Software Engineer focused on Java, Spring Boot, maintainable architecture, distributed systems, and university teaching.`
- **ES Title**: `Eduardo Mango — Ingeniero de Software Backend`
- **ES Description**: `Ingeniero de Software Backend enfocado en Java, Spring Boot, arquitectura mantenible, sistemas distribuidos y docencia universitaria.`

---

## Section 1: Hero (`#hero`)

| Key | EN | ES |
|---|---|---|
| Eyebrow | `Mar del Plata, Argentina` | `Mar del Plata, Argentina` |
| Headline | `Eduardo Mango` | `Eduardo Mango` |
| Subheadline | `Backend Software Engineer` | `Ingeniero de Software Backend` |
| Supporting line | `Java, Spring Boot & maintainable architecture. Building reliable APIs, legacy integrations, and distributed systems.` | `Java, Spring Boot y arquitectura mantenible. Construyo APIs confiables, integraciones legacy y sistemas distribuidos.` |
| Primary CTA | `Explore work` *(scrolls to `#about`)* | `Ver trayectoria` *(scrolls to `#about`)* |
| Secondary CTA | `Download CV` *(direct PDF download)* | `Descargar CV` *(descarga directa PDF)* |

---

## Sticky Left Column (Desktop `#content` Sidebar)

- **Name**: `Eduardo Mango`
- **Role**:
  - EN: `Backend Software Engineer`
  - ES: `Ingeniero de Software Backend`
- **Short tagline**:
  - EN: `Java, Spring Boot & clean architecture.`
  - ES: `Java, Spring Boot y arquitectura limpia.`
- **Navigation links**:
  - `#about`: `About` / `Sobre mí`
  - `#experience`: `Experience` / `Experiencia`
  - `#projects`: `Projects` / `Proyectos`
  - `#stack`: `Stack` / `Stack`
  - `#education`: `Education` / `Educación`
- **Utilities**:
  - Language toggle: `EN` / `ES`
  - CV download link: `Resume (PDF)` / `CV (PDF)` *(direct download in active language)*
- **Social icons**: GitHub, LinkedIn, Email (`mailto:` + copy button with `"Copied"` / `"Copiado"` tooltip)

---

## Section 2: About (`#about`)

*(First-person, 3 concise paragraphs — avoids duplicating sidebar/timeline lists and leads with engineering judgment.)*

### EN
I focus on designing backend systems that stay easy to reason about, test, and evolve — primarily with **Java** and **Spring Boot**. Whether integrating with a legacy system that exposes no API or splitting analytical workloads into a dedicated service, I optimize for clear boundaries and long-term maintainability.

Beyond writing code, I lead technical initiatives, conduct pull request reviews, and teach university-level software engineering — guiding hundreds of students through architecture, persistence, and clean code trade-offs.

My workflow pairs classic fundamentals — SOLID, modular architecture, and automated testing — with **specification-driven, AI-assisted engineering**, always backed by human review before anything ships.

### ES
Me enfoco en diseñar sistemas backend fáciles de mantener, probar y evolucionar — principalmente con **Java** y **Spring Boot**. Ya sea integrando un sistema legacy sin API o separando cargas analíticas en un microservicio dedicado, priorizo límites claros y mantenibilidad a largo plazo.

Más allá de escribir código, lidero iniciativas técnicas, hago code reviews en pull requests y ejerzo la docencia universitaria — acompañando a cientos de estudiantes en decisiones de arquitectura, persistencia y código limpio.

Mi forma de trabajar combina fundamentos clásicos — SOLID, arquitectura modular y pruebas automatizadas — con **ingeniería basada en especificaciones y asistida por IA**, siempre con revisión humana antes de llegar a producción.

---

## Section 3: Experience Timeline (`#experience`)

*(Ordered to lead with shipped software first, followed by teaching/leadership roles — scannable **Action → Decision → Scope/Outcome** bullets, max 3 per role.)*

### 1. Independent Software Developer
- **Date**: `Ongoing` / `En curso`
- **Role**:
  - EN: `Independent Software Developer · Freelance & Independent Projects`
  - ES: `Desarrollador de Software Independiente · Proyectos propios y freelance`
- **Highlights (EN)**:
  - **Delivered production & pilot systems** for real users — including **Ecoe-Practice** (830 clinical cases, publicly deployed) and **SysAssistant** (currently piloted by ~10 UTN professors ahead of institution-wide rollout).
  - **Automated delivery & quality**: built CI/CD pipelines (GitHub Actions), containerized environments (Docker), cloud deployments (Cloudflare), and automated test suites on core systems.
- **Highlights (ES)**:
  - **Entregué sistemas en producción y piloto** para usuarios reales — incluyendo **Ecoe-Practice** (830 casos clínicos, desplegada públicamente) y **SysAssistant** (actualmente en piloto con ~10 docentes de la UTN antes de su despliegue institucional).
  - **Automatización de entrega y calidad**: implementé pipelines CI/CD (GitHub Actions), entornos en contenedores (Docker), despliegues en nube (Cloudflare) y pruebas automatizadas en los sistemas principales.
- **Tags**: `Java`, `Spring Boot`, `Docker`, `Cloudflare`, `GitHub Actions`, `CI/CD`

### 2. Instituto Hilet
- **Date**: `May 2026 — Present` / `May 2026 — Actualidad`
- **Role**:
  - EN: `Lead Professor, Algorithms III`
  - ES: `Profesor Titular, Algoritmos III`
- **Highlights (EN)**:
  - **Designed the full curriculum from scratch**, teaching full-stack architecture with ASP.NET Core and React through reference applications including e-commerce systems.
  - **Evaluate student code and architectural decisions**, guiding API integration, state management, and relational data persistence.
- **Highlights (ES)**:
  - **Diseñé el plan de estudios y materiales desde cero**, enseñando arquitectura full-stack con ASP.NET Core y React mediante aplicaciones de referencia (incluyendo e-commerce).
  - **Reviso código y decisiones de arquitectura**, guiando integración de APIs, gestión de estado y persistencia relacional.
- **Tags**: `C#`, `ASP.NET Core`, `React`, `SQL`, `Architecture`, `Code Review`

### 3. Universidad Tecnológica Nacional (UTN)
- **Date**: `Mar 2024 — Present` / `Mar 2024 — Actualidad`
- **Roles**:
  - EN: `Adjunct Professor (Mar 2025 — Present)` / sub-role: `Teaching Assistant (Mar 2024 — Mar 2025)`
  - ES: `Profesor Adjunto (Mar 2025 — Actualidad)` / sub-rol: `Ayudante de Cátedra (Mar 2024 — Mar 2025)`
- **Highlights (EN)**:
  - **Built Programming III from scratch** (Java, Spring Boot, REST APIs, persistence) and coordinated TAs, rubrics, and delivery schedules for **192 and 198 students** across the two latest semesters.
  - **Lead PR reviews on GitHub** and build reference apps, coaching refactoring around SOLID principles, clean code, and design patterns.
  - **Contributed to Software Development Management** curriculum design, aligning academic projects with real engineering workflows.
- **Highlights (ES)**:
  - **Diseñé Programación III desde cero** (Java, Spring Boot, APIs REST, persistencia) y coordiné ayudantes, rúbricas y entregas para **192 y 198 estudiantes** en los últimos dos cuatrimestres.
  - **Lidero revisiones de PRs en GitHub** y desarrollo apps de referencia, guiando refactorizaciones con principios SOLID, código limpio y patrones de diseño.
  - **Contribuí al plan de estudios de Gestión del Desarrollo de Software**, alineando los proyectos académicos con prácticas reales de ingeniería.
- **Tags**: `Java`, `Spring Boot`, `REST APIs`, `SOLID`, `GitHub`, `Mentoring`

---

## Section 4: Selected Projects (`#projects`)

*(Ordered by impact & status: `Ecoe-Practice` → `SysAssistant` → `PriceTracker` → `Vado` → `GameScope`. Each card uses: 1-line **Hook**, **Key Technical Decision**, and **Verified Scope/Outcome** — keeping accuracy strictly truthful, including testing status.)*

### 1. Ecoe-Practice
- **Visual slot (`16:10`)**: `assets/project-screenshots/ECOE-MASTER.png` *(app screenshot: 15 units / 66 stations / 830 cases)*
- **Status**: `Live` / `En vivo` *(tiny `#22C55E` dot)*
- **Link**: `https://app.eduardomango.com.ar`
- **Subtitle**:
  - EN: `Gamified medical education platform`
  - ES: `Plataforma gamificada de educación médica`
- **Hook**:
  - EN: `Publicly deployed practice platform with 830 clinical cases — piloted by ~15 medical students, all of whom passed the theoretical exam.`
  - ES: `Plataforma desplegada públicamente con 830 casos clínicos — utilizada por ~15 estudiantes de medicina, de los cuales todos aprobaron el examen teórico.`
- **Highlights (EN)**:
  - Built end-to-end for Universidad Nacional de Mar del Plata ECOE exam prep, including automated testing and Cloudflare deployment.
  - Applied specification-driven development to accelerate prototyping, API design, and relational data modeling.
- **Highlights (ES)**:
  - Desarrollada end-to-end para preparar el examen clínico ECOE en la UNMdP, incluyendo pruebas automatizadas y despliegue en Cloudflare.
  - Apliqué desarrollo basado en especificaciones para acelerar el prototipado, el diseño de la API y el modelado de datos.
- **Tags**: `Web Platform`, `API Design`, `Spec-Driven`, `Cloudflare`, `Testing`

### 2. SysAssistant
- **Visual slot (`16:10`)**: `assets/project-screenshots/SysAssistant.png` *(extension login UI screenshot, zero PII)*
- **Status**: `Pilot · UTN` / `Piloto · UTN`
- **Link**: *None (internal tool)*
- **Subtitle**:
  - EN: `Legacy integration & academic automation`
  - ES: `Integración legacy y automatización académica`
- **Hook**:
  - EN: `Cross-browser extension piloted by ~10 UTN professors for exhaustive validation ahead of institution-wide rollout.`
  - ES: `Extensión multiplataforma utilizada actualmente por ~10 docentes de la UTN en pruebas exhaustivas previas al despliegue institucional.`
- **Highlights (EN)**:
  - Extended legacy Sysacad **100% client-side** — zero infrastructure changes and no exposed REST API required.
  - Automated grade reconciliation, final grade & academic status calculations, Excel/CSV import-export, and data normalization, backed by automated tests.
- **Highlights (ES)**:
  - Extiende el sistema legacy Sysacad **100% del lado del cliente** — sin modificar infraestructura ni depender de una API REST.
  - Automatiza conciliación de calificaciones, cálculo de condición académica y notas finales, importación/exportación Excel/CSV y normalización de datos, con pruebas automatizadas.
- **Tags**: `Chrome`, `Firefox`, `Cloudflare Workers`, `Legacy Integration`, `Testing`

### 3. PriceTracker
- **Visual slot (`16:10`)**: `assets/projects/pricetracker.svg` *(obsidian dark architecture diagram derived from real README)*
- **Status**: `Public Repo` / `Repositorio público`
- **Link**: `https://github.com/EduardoMango/PriceTracker`
- **Subtitle**:
  - EN: `Automated price monitoring backend`
  - ES: `Backend de monitoreo automatizado de precios`
- **Hook**:
  - EN: `Java 21 + Spring Boot backend tracking book prices across 2 bookstores (BuscaLibre & Librería Palito) with scheduled alerts and isolated transactions.`
  - ES: `Backend en Java 21 y Spring Boot que monitorea precios de libros en 2 librerías (BuscaLibre y Librería Palito) con alertas programadas y transacciones aisladas.`
- **Highlights (EN)**:
  - **Modular Package-by-Feature architecture** using the **Strategy + Orchestrator** patterns (`ClientOrchestrator` + `ClientService` adapters) so new stores plug in with zero changes to consumer code.
  - **Decoupled network I/O from DB transactions** (`REQUIRES_NEW` via a separate Spring AOP bean) to prevent HikariCP starvation; **Java Record Value Objects**, JPA Specifications, RFC 7807 errors, OpenAPI, PostgreSQL 16 & MailHog in Docker Compose.
- **Highlights (ES)**:
  - **Arquitectura modular Package by Feature** con patrones **Strategy + Orchestrator** (`ClientOrchestrator` + adaptadores `ClientService`) para sumar nuevas tiendas sin modificar código existente.
  - **Desacoplé I/O de red de transacciones DB** (`REQUIRES_NEW` en un bean separado para evitar self-invocation del proxy AOP y saturación de HikariCP); **Value Objects con Java Records**, JPA Specifications, RFC 7807, OpenAPI, PostgreSQL 16 y MailHog en Docker Compose.
- **Tags**: `Java 21`, `Spring Boot`, `PostgreSQL`, `Docker Compose`, `MailHog`, `OpenAPI`

### 4. Vado
- **Visual slot (`16:10`)**: `assets/project-screenshots/Vado.png` *(frontend UI screenshot)*
- **Status**: `In Development` / `En desarrollo` *(tiny `#A1A1AA` dot)*
- **Link**: *None yet*
- **Subtitle**:
  - EN: `Personal finance & predictive analytics`
  - ES: `Finanzas personales y analítica predictiva`
- **Hook**:
  - EN: `Distributed platform pairing a Spring Boot core API with a Python analytics microservice and shared web/mobile TypeScript contracts.`
  - ES: `Plataforma distribuida que combina una API core en Spring Boot con un microservicio analítico en Python y contratos TypeScript compartidos entre web y mobile.`
- **Highlights (EN)**:
  - Separated analytical workloads into **Python** to leverage its mature data ecosystem for financial projections, independent scaling, and future ML readiness.
  - Covered by automated tests and built via a spec-driven, multi-agent workflow with plan alignment and human review before implementation.
- **Highlights (ES)**:
  - **Separé el procesamiento analítico en Python** para aprovechar su madurez en proyecciones financieras, escalabilidad independiente y futura integración con machine learning.
  - Incluye pruebas automatizadas y se desarrolla con flujo basado en especificaciones y asistencia multiagente con revisión humana previa.
- **Tags**: `Java`, `Spring Boot`, `Python`, `React`, `React Native`, `TypeScript`, `Testing`

### 5. GameScope
- **Visual slot (`16:10`)**: `assets/project-screenshots/Gamescope.jpg` *(app screenshot)*
- **Status**: `Public Repo` / `Repositorio público`
- **Link**: `https://github.com/EduardoMango/GameScopeAPI`
- **Subtitle**:
  - EN: `Video game social platform`
  - ES: `Plataforma social de videojuegos`
- **Hook**:
  - EN: `Owned the entire backend (100+ OpenAPI-documented endpoints) as Tech Lead & Product Owner in a 5-person team over 3 months.`
  - ES: `Responsable completo del backend (+100 endpoints documentados en OpenAPI) como Tech Lead y Product Owner en un equipo de 5 personas durante 3 meses.`
- **Highlights (EN)**:
  - Architected layered REST APIs with Spring Security, stateless JWT auth, JPA, and HATEOAS supporting recommendations, notifications, dynamic rankings, and social lists.
  - Coordinated backend architecture, backlog prioritization, and API contracts with the Angular frontend team through delivery.
- **Highlights (ES)**:
  - Diseñé APIs REST en capas con Spring Security, autenticación JWT, JPA y HATEOAS para recomendaciones, notificaciones, rankings dinámicos y listas sociales.
  - Coordiné arquitectura backend, backlog y contratos de integración con el equipo frontend en Angular hasta la entrega.
- **Tags**: `Java`, `Spring Boot`, `PostgreSQL`, `JWT`, `OpenAPI`, `HATEOAS`, `Angular`

---

## Section 5: Technical Stack & Practices (`#stack`)

*(Split into **Core** vs **Additional / Working Knowledge** to sharpen hireable backend focus.)*

### Core Stack
| Category (EN / ES) | Items |
|---|---|
| `Backend & Core` / `Backend y core` | `Java`, `Spring Boot`, `Spring Security`, `Spring Data JPA`, `Hibernate`, `REST APIs`, `PostgreSQL`, `SQL` |
| `Architecture` / `Arquitectura` | `Hexagonal & Layered`, `Microservices`, `SOLID`, `Design Patterns`, `JWT`, `OpenAPI` |
| `Testing & DevOps` / `Pruebas y DevOps` | `JUnit 5`, `Mockito`, `MockMvc`, `Docker`, `Docker Compose`, `GitHub Actions`, `CI/CD`, `Git`, `Linux` |
| `Practices` / `Prácticas` | *EN:* `Synchronous REST & async Kafka producer-consumer flows; JUnit/Mockito suites for edge cases and regressions; DB indexing, transaction isolation & automated GitHub Actions pipelines.` / *ES:* `Integraciones REST síncronas y flujos asíncronos productor-consumidor con Kafka; suites con JUnit/Mockito para casos borde y regresiones; indexación DB, aislamiento transaccional y pipelines en GitHub Actions.` |

### Additional & Working Knowledge
| Category (EN / ES) | Items |
|---|---|
| `Other Languages & Frameworks` / `Otros lenguajes y frameworks` | `C#`, `ASP.NET Core`, `Entity Framework`, `Dapper`, `Python`, `TypeScript`, `JavaScript`, `C` |
| `Frontend & Mobile` / `Frontend y mobile` | `React`, `Angular`, `React Native`, `HTML/CSS` |
| `Integration, Data & Cloud` / `Integración, datos y nube` | `Apache Kafka`, `Event-driven`, `OAuth 2.0`, `WebClient`, `HttpClient`, `MySQL`, `SQL Server`, `Cloudflare Pages/Workers`, `VPS`, `Postman` |
| `AI-Assisted Engineering` / `Ingeniería asistida por IA` | `Claude Code`, `Cursor`, `GitHub Copilot`, `Antigravity`, `MCP`, `Custom Agents`, `Multi-agent Orchestration` |

---

## Section 6: Education, Certifications & Languages (`#education`)

- **2024** — `Associate Degree in Programming` / `Tecnicatura Universitaria en Programación` — Universidad Tecnológica Nacional (UTN)
- **2024** — `Introduction to Spring Boot` / `Introducción a Spring Boot` — UTN
- **2024** — `Agile Scrum for Beginners` / `Agile Scrum para Principiantes` — Udemy
- **`Languages` / `Idiomas`** — `Spanish (native) · English (C1)` / `Español (nativo) · Inglés (C1)`

---

## Section 7: Footer

- **EN**: `Built with Astro & Tailwind. Deployed on Cloudflare · eduardomango.com.ar`
- **ES**: `Construido con Astro y Tailwind. Desplegado en Cloudflare · eduardomango.com.ar`
- Subtle links: `GitHub`, `LinkedIn`, `Email`, `CV (PDF)`
