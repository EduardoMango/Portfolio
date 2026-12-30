export type Lang = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface ExperienceItem {
  id: string;
  date: LocalizedText;
  role: LocalizedText;
  subRole?: LocalizedText;
  highlights: {
    en: string[];
    es: string[];
  };
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  href?: string;
  image: string;
  imageAlt: LocalizedText;
  isLightUi?: boolean;
  isDiagram?: boolean;
  status: LocalizedText;
  statusDot?: 'live' | 'dev';
  subtitle: LocalizedText;
  hook: LocalizedText;
  highlights: {
    en: string[];
    es: string[];
  };
  tags: string[];
}

export interface StackRow {
  label: LocalizedText;
  value: LocalizedText | string;
}

export interface EducationRow {
  label: LocalizedText | string;
  title: LocalizedText;
  institution?: string;
}

export const SITE = {
  name: 'Eduardo Mango',
  domain: 'eduardomango.com.ar',
  url: 'https://eduardomango.com.ar',
  location: 'Mar del Plata, Argentina',
  email: 'eduardomango08@gmail.com',
  github: 'https://github.com/EduardoMango',
  linkedin: 'https://www.linkedin.com/in/eduardo-mango',
  cv: {
    en: {
      href: '/cv/eduardo-mango-cv-en.pdf',
      filename: 'Eduardo_Mango_Backend_Software_Engineer.pdf',
    },
    es: {
      href: '/cv/eduardo-mango-cv-es.pdf',
      filename: 'Eduardo_Mango_Ingeniero_de_Software_Backend_ES.pdf',
    },
  },
} as const;

export const META = {
  title: {
    en: 'Eduardo Mango — Backend Software Engineer',
    es: 'Eduardo Mango — Ingeniero de Software Backend',
  },
  description: {
    en: 'Backend Software Engineer focused on Java, Spring Boot, maintainable architecture, distributed systems, and university teaching.',
    es: 'Ingeniero de Software Backend enfocado en Java, Spring Boot, arquitectura mantenible, sistemas distribuidos y docencia universitaria.',
  },
} as const;

export const HERO = {
  eyebrow: {
    en: 'Mar del Plata, Argentina',
    es: 'Mar del Plata, Argentina',
  },
  role: {
    en: 'Backend Software Engineer',
    es: 'Ingeniero de Software Backend',
  },
  summary: {
    en: 'Java, Spring Boot & maintainable architecture. Building reliable APIs, legacy integrations, and distributed systems.',
    es: 'Java, Spring Boot y arquitectura mantenible. Construyo APIs confiables, integraciones legacy y sistemas distribuidos.',
  },
  ctaPrimary: {
    en: 'Explore work',
    es: 'Ver trayectoria',
  },
  ctaSecondary: {
    en: 'Download CV',
    es: 'Descargar CV',
  },
  topResume: {
    en: 'Resume',
    es: 'CV',
  },
  scrollLabel: {
    en: 'Scroll to content',
    es: 'Ir al contenido',
  },
} as const;

export const SIDEBAR = {
  tagline: {
    en: 'Java, Spring Boot & clean architecture.',
    es: 'Java, Spring Boot y arquitectura limpia.',
  },
  cvLabel: {
    en: 'CV (PDF)',
    es: 'CV (PDF)',
  },
  copied: {
    en: 'Copied',
    es: 'Copiado',
  },
  copyEmailLabel: {
    en: 'Copy email address',
    es: 'Copiar correo electrónico',
  },
  sendEmailLabel: {
    en: 'Send email',
    es: 'Enviar correo',
  },
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: { en: 'About', es: 'Sobre mí' } },
  { id: 'experience', label: { en: 'Experience', es: 'Experiencia' } },
  { id: 'projects', label: { en: 'Projects', es: 'Proyectos' } },
  { id: 'stack', label: { en: 'Stack', es: 'Stack' } },
  { id: 'education', label: { en: 'Education', es: 'Educación' } },
] as const;

export const SECTION_TITLES = {
  about: { en: 'About', es: 'Sobre mí' },
  experience: { en: 'Experience', es: 'Experiencia' },
  projects: { en: 'Projects', es: 'Proyectos' },
  stack: { en: 'Stack & Practices', es: 'Stack y prácticas' },
  coreStack: { en: 'Core Stack', es: 'Stack principal' },
  additionalStack: {
    en: 'Additional & Working Knowledge',
    es: 'Conocimiento adicional',
  },
  education: {
    en: 'Education & Certifications',
    es: 'Educación y certificaciones',
  },
} as const;

export const ABOUT_PARAGRAPHS = {
  en: [
    'I focus on designing backend systems that stay easy to reason about, test, and evolve — primarily with <strong>Java</strong> and <strong>Spring Boot</strong>. Whether integrating with a legacy system that exposes no API or splitting analytical workloads into a dedicated service, I optimize for clear boundaries and long-term maintainability.',
    'Beyond writing code, I lead technical initiatives, conduct pull request reviews, and teach university-level software engineering — guiding hundreds of students through architecture, persistence, and clean code trade-offs.',
    'My workflow pairs classic fundamentals — SOLID, modular architecture, and automated testing — with <strong>specification-driven, AI-assisted engineering</strong>, always backed by human review before anything ships.',
  ],
  es: [
    'Me enfoco en diseñar sistemas backend fáciles de mantener, probar y evolucionar — principalmente con <strong>Java</strong> y <strong>Spring Boot</strong>. Ya sea integrando un sistema legacy sin API o separando cargas analíticas en un microservicio dedicado, priorizo límites claros y mantenibilidad a largo plazo.',
    'Más allá de escribir código, lidero iniciativas técnicas, hago code reviews en pull requests y ejerzo la docencia universitaria — acompañando a cientos de estudiantes en decisiones de arquitectura, persistencia y código limpio.',
    'Mi forma de trabajar combina fundamentos clásicos — SOLID, arquitectura modular y pruebas automatizadas — con <strong>ingeniería basada en especificaciones y asistida por IA</strong>, siempre con revisión humana antes de llegar a producción.',
  ],
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'independent',
    date: { en: 'Ongoing', es: 'En curso' },
    role: {
      en: 'Independent Software Developer · Freelance & Independent Projects',
      es: 'Desarrollador de Software Independiente · Proyectos propios y freelance',
    },
    highlights: {
      en: [
        '<strong>Delivered production & pilot systems</strong> for real users — including <strong>Ecoe-Practice</strong> (830 clinical cases, publicly deployed) and <strong>SysAssistant</strong> (currently piloted by ~10 UTN professors ahead of institution-wide rollout).',
        '<strong>Automated delivery & quality</strong>: built CI/CD pipelines (GitHub Actions), containerized environments (Docker), cloud deployments (Cloudflare), and automated test suites on core systems.',
      ],
      es: [
        '<strong>Entregué sistemas en producción y piloto</strong> para usuarios reales — incluyendo <strong>Ecoe-Practice</strong> (830 casos clínicos, desplegada públicamente) y <strong>SysAssistant</strong> (actualmente en piloto con ~10 docentes de la UTN antes de su despliegue institucional).',
        '<strong>Automatización de entrega y calidad</strong>: implementé pipelines CI/CD (GitHub Actions), entornos en contenedores (Docker), despliegues en nube (Cloudflare) y pruebas automatizadas en los sistemas principales.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'Docker', 'Cloudflare', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: 'hilet',
    date: { en: 'May 2026 — Present', es: 'May 2026 — Actualidad' },
    role: {
      en: 'Lead Professor, Algorithms III · Instituto Hilet',
      es: 'Profesor Titular, Algoritmos III · Instituto Hilet',
    },
    highlights: {
      en: [
        '<strong>Designed the full curriculum from scratch</strong>, teaching full-stack architecture with ASP.NET Core and React through reference applications including e-commerce systems.',
        '<strong>Evaluate student code and architectural decisions</strong>, guiding API integration, state management, and relational data persistence.',
      ],
      es: [
        '<strong>Diseñé el plan de estudios y materiales desde cero</strong>, enseñando arquitectura full-stack con ASP.NET Core y React mediante aplicaciones de referencia (incluyendo e-commerce).',
        '<strong>Reviso código y decisiones de arquitectura</strong>, guiando integración de APIs, gestión de estado y persistencia relacional.',
      ],
    },
    tags: ['C#', 'ASP.NET Core', 'React', 'SQL', 'Architecture', 'Code Review'],
  },
  {
    id: 'utn',
    date: { en: 'Mar 2024 — Present', es: 'Mar 2024 — Actualidad' },
    role: {
      en: 'Adjunct Professor · Universidad Tecnológica Nacional (UTN)',
      es: 'Profesor Adjunto · Universidad Tecnológica Nacional (UTN)',
    },
    subRole: {
      en: 'Adjunct Professor (Mar 2025 — Present) · Teaching Assistant (Mar 2024 — Mar 2025)',
      es: 'Profesor Adjunto (Mar 2025 — Actualidad) · Ayudante de Cátedra (Mar 2024 — Mar 2025)',
    },
    highlights: {
      en: [
        '<strong>Built Programming III from scratch</strong> (Java, Spring Boot, REST APIs, persistence) and coordinated TAs, rubrics, and delivery schedules for <strong>192 and 198 students</strong> across the two latest semesters.',
        '<strong>Lead PR reviews on GitHub</strong> and build reference apps, coaching refactoring around SOLID principles, clean code, and design patterns.',
        '<strong>Contributed to Software Development Management</strong> curriculum design, aligning academic projects with real engineering workflows.',
      ],
      es: [
        '<strong>Diseñé Programación III desde cero</strong> (Java, Spring Boot, APIs REST, persistencia) y coordiné ayudantes, rúbricas y entregas para <strong>192 y 198 estudiantes</strong> en los últimos dos cuatrimestres.',
        '<strong>Lidero revisiones de PRs en GitHub</strong> y desarrollo apps de referencia, guiando refactorizaciones con principios SOLID, código limpio y patrones de diseño.',
        '<strong>Contribuí al plan de estudios de Gestión del Desarrollo de Software</strong>, alineando los proyectos académicos con prácticas reales de ingeniería.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'REST APIs', 'SOLID', 'GitHub', 'Mentoring'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecoe-practice',
    title: 'Ecoe-Practice',
    href: 'https://app.eduardomango.com.ar',
    image: '/projects/ecoe-practice.webp',
    imageAlt: {
      en: 'Ecoe-Practice medical exam mastery dashboard showing 15 units, 66 stations, and 830 clinical cases',
      es: 'Panel de Ecoe-Practice mostrando 15 unidades, 66 estaciones y 830 casos clínicos',
    },
    isLightUi: true,
    status: { en: 'Live', es: 'En vivo' },
    statusDot: 'live',
    subtitle: {
      en: 'Gamified medical education platform',
      es: 'Plataforma gamificada de educación médica',
    },
    hook: {
      en: 'Publicly deployed practice platform with 830 clinical cases — piloted by ~15 medical students, all of whom passed the theoretical exam.',
      es: 'Plataforma desplegada públicamente con 830 casos clínicos — utilizada por ~15 estudiantes de medicina, de los cuales todos aprobaron el examen teórico.',
    },
    highlights: {
      en: [
        'Built end-to-end for Universidad Nacional de Mar del Plata ECOE exam prep, including automated testing and Cloudflare deployment.',
        'Applied specification-driven development to accelerate prototyping, API design, and relational data modeling.',
      ],
      es: [
        'Desarrollada end-to-end para preparar el examen clínico ECOE en la UNMdP, incluyendo pruebas automatizadas y despliegue en Cloudflare.',
        'Apliqué desarrollo basado en especificaciones para acelerar el prototipado, el diseño de la API y el modelado de datos.',
      ],
    },
    tags: ['Web Platform', 'API Design', 'Spec-Driven', 'Cloudflare', 'Testing'],
  },
  {
    id: 'sysassistant',
    title: 'SysAssistant',
    image: '/projects/sysassistant.webp',
    imageAlt: {
      en: 'SysAssistant browser extension interface over UTN regional login portal',
      es: 'Interfaz de la extensión SysAssistant sobre el portal docente de UTN FRMDP',
    },
    status: { en: 'Pilot · UTN', es: 'Piloto · UTN' },
    subtitle: {
      en: 'Legacy integration & academic automation',
      es: 'Integración legacy y automatización académica',
    },
    hook: {
      en: 'Cross-browser extension piloted by ~10 UTN professors for exhaustive validation ahead of institution-wide rollout.',
      es: 'Extensión multiplataforma utilizada actualmente por ~10 docentes de la UTN en pruebas exhaustivas previas al despliegue institucional.',
    },
    highlights: {
      en: [
        'Extended legacy Sysacad <strong>100% client-side</strong> — zero infrastructure changes and no exposed REST API required.',
        'Automated grade reconciliation, final grade & academic status calculations, Excel/CSV import-export, and data normalization, backed by automated tests.',
      ],
      es: [
        'Extiende el sistema legacy Sysacad <strong>100% del lado del cliente</strong> — sin modificar infraestructura ni depender de una API REST.',
        'Automatiza conciliación de calificaciones, cálculo de condición académica y notas finales, importación/exportación Excel/CSV y normalización de datos, con pruebas automatizadas.',
      ],
    },
    tags: ['Chrome', 'Firefox', 'Cloudflare Workers', 'Legacy Integration', 'Testing'],
  },
  {
    id: 'pricetracker',
    title: 'PriceTracker',
    href: 'https://github.com/EduardoMango/PriceTracker',
    image: '/projects/pricetracker.svg',
    imageAlt: {
      en: 'PriceTracker system architecture diagram showing REST/Scheduled triggers, ClientOrchestrator, Strategy adapters, REQUIRES_NEW PriceUpdateService, PostgreSQL 16, and MailHog inside Docker Compose',
      es: 'Diagrama de arquitectura de PriceTracker con triggers REST/Scheduled, ClientOrchestrator, adaptadores Strategy, PriceUpdateService aislado, PostgreSQL 16 y MailHog en Docker Compose',
    },
    isDiagram: true,
    status: { en: 'Public Repo', es: 'Repositorio público' },
    subtitle: {
      en: 'Automated price monitoring backend',
      es: 'Backend de monitoreo automatizado de precios',
    },
    hook: {
      en: 'Java 21 + Spring Boot backend tracking book prices across 2 bookstores (BuscaLibre & Librería Palito) with scheduled alerts and isolated transactions.',
      es: 'Backend en Java 21 y Spring Boot que monitorea precios de libros en 2 librerías (BuscaLibre y Librería Palito) con alertas programadas y transacciones aisladas.',
    },
    highlights: {
      en: [
        '<strong>Modular Package-by-Feature architecture</strong> using the <strong>Strategy + Orchestrator</strong> patterns (<code>ClientOrchestrator</code> + <code>ClientService</code> adapters) so new stores plug in with zero changes to consumer code.',
        '<strong>Decoupled network I/O from DB transactions</strong> (<code>REQUIRES_NEW</code> via a separate Spring AOP bean) to prevent HikariCP starvation; <strong>Java Record Value Objects</strong>, JPA Specifications, RFC 7807 errors, OpenAPI, PostgreSQL 16 & MailHog in Docker Compose.',
      ],
      es: [
        '<strong>Arquitectura modular Package by Feature</strong> con patrones <strong>Strategy + Orchestrator</strong> (<code>ClientOrchestrator</code> + adaptadores <code>ClientService</code>) para sumar nuevas tiendas sin modificar código existente.',
        '<strong>Desacoplé I/O de red de transacciones DB</strong> (<code>REQUIRES_NEW</code> en un bean separado para evitar self-invocation del proxy AOP y saturación de HikariCP); <strong>Value Objects con Java Records</strong>, JPA Specifications, RFC 7807, OpenAPI, PostgreSQL 16 y MailHog en Docker Compose.',
      ],
    },
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker Compose', 'MailHog', 'OpenAPI'],
  },
  {
    id: 'vado',
    title: 'Vado',
    image: '/projects/vado.webp',
    imageAlt: {
      en: 'Vado personal finance web interface showing net worth, multi-currency accounts, and savings goals',
      es: 'Interfaz web de Vado finanzas personales mostrando patrimonio neto, cuentas multimoneda y metas de ahorro',
    },
    isLightUi: true,
    status: { en: 'In Development', es: 'En desarrollo' },
    statusDot: 'dev',
    subtitle: {
      en: 'Personal finance & predictive analytics',
      es: 'Finanzas personales y analítica predictiva',
    },
    hook: {
      en: 'Distributed platform pairing a Spring Boot core API with a Python analytics microservice and shared web/mobile TypeScript contracts.',
      es: 'Plataforma distribuida que combina una API core en Spring Boot con un microservicio analítico en Python y contratos TypeScript compartidos entre web y mobile.',
    },
    highlights: {
      en: [
        'Separated analytical workloads into <strong>Python</strong> to leverage its mature data ecosystem for financial projections, independent scaling, and future ML readiness.',
        'Covered by automated tests and built via a spec-driven, multi-agent workflow with plan alignment and human review before implementation.',
      ],
      es: [
        '<strong>Separé el procesamiento analítico en Python</strong> para aprovechar su madurez en proyecciones financieras, escalabilidad independiente y futura integración con machine learning.',
        'Incluye pruebas automatizadas y se desarrolla con flujo basado en especificaciones y asistencia multiagente con revisión humana previa.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'Python', 'React', 'React Native', 'TypeScript', 'Testing'],
  },
  {
    id: 'gamescope',
    title: 'GameScope',
    href: 'https://github.com/EduardoMango/GameScopeAPI',
    image: '/projects/gamescope.webp',
    imageAlt: {
      en: 'GameScope social video game platform interface',
      es: 'Interfaz de la plataforma social de videojuegos GameScope',
    },
    status: { en: 'Public Repo', es: 'Repositorio público' },
    subtitle: {
      en: 'Video game social platform',
      es: 'Plataforma social de videojuegos',
    },
    hook: {
      en: 'Owned the entire backend (100+ OpenAPI-documented endpoints) as Tech Lead & Product Owner in a 5-person team over 3 months.',
      es: 'Responsable completo del backend (+100 endpoints documentados en OpenAPI) como Tech Lead y Product Owner en un equipo de 5 personas durante 3 meses.',
    },
    highlights: {
      en: [
        'Architected layered REST APIs with Spring Security, stateless JWT auth, JPA, and HATEOAS supporting recommendations, notifications, dynamic rankings, and social lists.',
        'Coordinated backend architecture, backlog prioritization, and API contracts with the Angular frontend team through delivery.',
      ],
      es: [
        'Diseñé APIs REST en capas con Spring Security, autenticación JWT, JPA y HATEOAS para recomendaciones, notificaciones, rankings dinámicos y listas sociales.',
        'Coordiné arquitectura backend, backlog y contratos de integración con el equipo frontend en Angular hasta la entrega.',
      ],
    },
    tags: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'OpenAPI', 'HATEOAS', 'Angular'],
  },
];

export const CORE_STACK: StackRow[] = [
  {
    label: { en: 'Backend & Core', es: 'Backend y core' },
    value: 'Java, Spring Boot, Spring Security, Spring Data JPA, Hibernate, REST APIs, PostgreSQL, SQL',
  },
  {
    label: { en: 'Architecture', es: 'Arquitectura' },
    value: 'Hexagonal & Layered, Microservices, SOLID, Design Patterns, JWT, OpenAPI',
  },
  {
    label: { en: 'Testing & DevOps', es: 'Pruebas y DevOps' },
    value: 'JUnit 5, Mockito, MockMvc, Docker, Docker Compose, GitHub Actions, CI/CD, Git, Linux',
  },
  {
    label: { en: 'Practices', es: 'Prácticas' },
    value: {
      en: 'Synchronous REST & async Kafka producer-consumer flows; JUnit/Mockito suites for edge cases and regressions; DB indexing, transaction isolation & automated GitHub Actions pipelines.',
      es: 'Integraciones REST síncronas y flujos asíncronos productor-consumidor con Kafka; suites con JUnit/Mockito para casos borde y regresiones; indexación DB, aislamiento transaccional y pipelines en GitHub Actions.',
    },
  },
];

export const ADDITIONAL_STACK: StackRow[] = [
  {
    label: { en: 'Other Languages', es: 'Otros lenguajes' },
    value: 'C#, ASP.NET Core, Entity Framework, Dapper, Python, TypeScript, JavaScript, C',
  },
  {
    label: { en: 'Frontend & Mobile', es: 'Frontend y mobile' },
    value: 'React, Angular, React Native, HTML/CSS',
  },
  {
    label: { en: 'Integration & Cloud', es: 'Integración y nube' },
    value: 'Apache Kafka, Event-driven, OAuth 2.0, WebClient, HttpClient, MySQL, SQL Server, Cloudflare Pages/Workers, VPS, Postman',
  },
  {
    label: { en: 'AI-Assisted Engineering', es: 'Ingeniería asistida por IA' },
    value: 'Claude Code, Cursor, GitHub Copilot, Antigravity, MCP, Custom Agents, Multi-agent Orchestration',
  },
];

export const EDUCATION: EducationRow[] = [
  {
    label: '2024',
    title: {
      en: 'Associate Degree in Programming',
      es: 'Tecnicatura Universitaria en Programación',
    },
    institution: 'UTN',
  },
  {
    label: '2024',
    title: {
      en: 'Introduction to Spring Boot',
      es: 'Introducción a Spring Boot',
    },
    institution: 'UTN',
  },
  {
    label: '2024',
    title: {
      en: 'Agile Scrum for Beginners',
      es: 'Agile Scrum para Principiantes',
    },
    institution: 'Udemy',
  },
  {
    label: { en: 'Languages', es: 'Idiomas' },
    title: {
      en: 'Spanish (native) · English (C1)',
      es: 'Español (nativo) · Inglés (C1)',
    },
  },
];

export const FOOTER = {
  copy: {
    en: 'Built with Astro & Tailwind. Deployed on Cloudflare · eduardomango.com.ar',
    es: 'Construido con Astro y Tailwind. Desplegado en Cloudflare · eduardomango.com.ar',
  },
  cv: {
    en: 'CV (PDF)',
    es: 'CV (PDF)',
  },
} as const;
