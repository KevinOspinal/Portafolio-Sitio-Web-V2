import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "mes-produccion-en-linea",
    title: "MES — Production line",
    description:
      "Plant Manufacturing Execution System: it monitors, controls and optimizes production processes in real time. It is the core transactional system — production orders, machine status and downtime, shifts, maintenance, quality and scheduling — with JWT authentication and dynamic role-based permissions. APIFlask backend with WebSocket and Redis for real time, PostgreSQL versioned with Alembic, and integrations with the plant's legacy ERP, a headless CMS for catalogs and a laboratory FTP server.",
    role: "Full Stack Developer",
    // Curated: the pieces that define the architecture, not every dependency.
    stack: [
      "Nuxt 3",
      "Vue 3",
      "TypeScript",
      "Vuetify 3",
      "Pinia",
      "Pug",
      "Socket.IO",
      "Python",
      "APIFlask",
      "JWT",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Directus",
    ],
    // Internal Plafilm system: no public repository and no real screenshot —
    // the screen shows live production orders and data. The cover is a
    // schematic CSS replica (see ProjectVisual).
    links: [],
    featured: true,
    category: "profesional",
  },
  {
    id: "dashboard-desperdicio",
    title: "Waste Traceability Dashboard",
    description:
      "End-to-end dashboard for tracing material waste in industrial production, used on the plant floor to monitor and reduce material losses. Flask backend exposing a REST API and WebSocket that consolidates two PostgreSQL databases (ERP and MES), processes data with pandas and refreshes its cache through scheduled jobs; Nuxt 4 frontend consuming it through its Nitro layer as a proxy. Deployed on Docker behind Nginx with TLS.",
    role: "Full Stack Developer",
    // Curated, not exhaustive: it lists the pieces that define the architecture
    // (real time, data, infrastructure), not every dependency.
    stack: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Vuetify 3",
      "Pinia",
      "Chart.js",
      "Socket.IO",
      "Python",
      "Flask",
      "SQLAlchemy",
      "pandas",
      "APScheduler",
      "PostgreSQL",
      "Docker",
      "Nginx",
    ],
    // Intentionally has no `image`: it is an internal Plafilm system and the real
    // screenshot would expose production figures. The cover is a schematic CSS
    // replica (see ProjectVisual) that reproduces the layout without the data.
    links: [],
    featured: true,
    category: "profesional",
  },
  {
    id: "zenda",
    title: "Zenda",
    description:
      "Multi-tenant SaaS for restaurants and cafés in Colombia that covers the entire sales cycle: tables, orders, real-time kitchen tickets, a cash register with cash count and mixed payments, deliveries with courier settlement, and reports for the owner, with six roles and role-based permissions. Express 5 backend with Prisma over PostgreSQL, isolating each business with Row-Level Security; JWT sessions with rotating refresh tokens, Zod validation and money handled as exact decimals. Mobile-first Nuxt 4 frontend built with Nuxt UI and kept in sync over Socket.IO. More than 580 automated tests and a pilot deployed on Seenode.",
    role: "Full Stack Developer",
    stack: [
      "Nuxt 4",
      "Vue 3",
      "JavaScript",
      "Nuxt UI",
      "Tailwind CSS 4",
      "Pinia",
      "Socket.IO",
      "Node.js",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Zod",
      "JWT",
      "Vitest",
      "Docker",
    ],
    image: {
      src: "/images/projects/zenda.jpg",
      alt: "Zenda sign-in screen, with the brand panel summarizing tables, kitchen, cash register and deliveries, and the business sign-in form",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/Zenda",
        kind: "github",
      },
      {
        label: "Demo",
        href: "https://zenda-2.seenode.app",
        kind: "demo",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "billetera",
    title: "Lúmina Finance",
    description:
      "Full-stack digital wallet web platform built on the Next.js App Router: custom authentication with hashed passwords and a JWT session cookie, middleware-protected routes, and a route-handler API over PostgreSQL with SQL transactions. It covers accounts and transfers, transactions with filters and pagination, budgets and reports, with a dashboard whose charts are hand-built in SVG — no chart library.",
    role: "Full Stack Developer",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "PostgreSQL",
      "SQL",
      "JWT",
      "bcrypt",
    ],
    image: {
      src: "/images/projects/billetera.jpg",
      alt: "Lúmina Finance dashboard showing available balance, an income vs. expenses chart and a breakdown of expenses by category",
    },
    // Points at the branch, not `main`: main only holds the initial
    // create-next-app scaffold. Once `stag-creado-backend` lands on main, this
    // href goes back to the repository root.
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/billetera/tree/stag-creado-backend",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "pcconect",
    title: "PCCONECT",
    description:
      "Order management web system for a computer equipment company: customer records, equipment inventory and rental, maintenance, repair or sales orders, with line-level detail (equipment, quantity, price and dates). Client-server architecture split into two independent npm applications talking over a REST API, with JWT authentication in an httpOnly cookie and hand-written SQL queries, no ORM.",
    // The repository belongs to another developer and the work was shared:
    // stating it up front keeps the role from reading as sole authorship.
    role: "Full Stack Developer · team project",
    stack: [
      "React 18",
      "Vite",
      "React Router",
      "Axios",
      "React Hook Form",
      "Bootstrap 5",
      "Node.js",
      "Express",
      "MariaDB",
      "SQL",
      "JWT",
      "bcrypt",
    ],
    image: {
      src: "/images/projects/pcconect.jpg",
      alt: "PCCONECT sign-in screen, showing the order management system's value proposition and the login form",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/jhumanez099/Pcconect",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "semana-ingenieria",
    title: "Engineering Week",
    description:
      "Web platform for Unicatólica's institutional event: a catalog of talks, events and projects with online registration and per-activity seat limits. Client-server architecture split into two independent npm applications that talk over HTTP, with JWT authentication in a cookie, Context API and role-protected routes.",
    role: "Full Stack Developer",
    stack: [
      "React 18",
      "Vite",
      "React Router",
      "Axios",
      "Bootstrap 5",
      "React Hook Form",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
      "bcrypt",
    ],
    image: {
      src: "/images/projects/semana-ingenieria.jpg",
      alt: "Landing page of the Engineering Week platform, showing the event description and talk cards with seat counts and registration",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/Semana-Ingeneria",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "mi-boda",
    title: "My Wedding — Digital invitation",
    description:
      "Wedding invitation site with a personal link per guest: each person enters with their own code, confirms attendance and gets their assigned table revealed. Full-stack in Nuxt with a Nitro API validated by Zod over PostgreSQL on Supabase, with versioned migrations for guests, RSVPs, tables and seats. The experience layer adds GSAP animations, audio and a countdown, always honoring the reduced-motion preference.",
    role: "Full Stack Developer",
    stack: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Nitro",
      "Tailwind CSS 4",
      "Pinia",
      "GSAP",
      "Howler.js",
      "Supabase",
      "PostgreSQL",
      "SQL",
      "Zod",
    ],
    image: {
      src: "/images/projects/mi-boda.jpg",
      alt: "Cover of the digital wedding invitation, showing the date, the couple's names and the link to the demo invitation",
    },
    // HEADS UP: as of today the repository is private and this URL returns 404
    // to anyone but its owner. It needs to be made public for the link to work.
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/Mi_Boda",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "engage-360",
    title: "Engage 360",
    description:
      "Contact center mini-panel with a four-layer backend architecture and a Nuxt frontend, designed with explicit UTC-5 time zone handling as a business constraint.",
    stack: ["Node.js", "Express", "PostgreSQL", "Nuxt", "Vuetify 3"],
    // TODO(kevin): add the GitHub/demo links here once they are available.
    links: [],
    featured: true,
    category: "profesional",
    hidden: true,
  },
  {
    id: "portafolio-web",
    title: "This portfolio",
    description:
      "This very site: a portfolio built with feature-based architecture, typed content and documented technical decisions — the best way to show how I build software, not just what I build.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vitest"],
    // Documentation only: what this project demonstrates is not the code
    // itself, but how technical decisions are reasoned about and written down.
    links: [
      {
        label: "Architecture",
        href: "https://github.com/KevinOspinal/Portafolio-Sitio-Web-V2/blob/main/ARCHITECTURE.md",
        kind: "docs",
      },
      {
        label: "Technical decisions",
        href: "https://github.com/KevinOspinal/Portafolio-Sitio-Web-V2/blob/main/DECISIONS.md",
        kind: "docs",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "veterinaria-angular",
    title: "Veterinary clinic (Angular)",
    description:
      "Academic web application for veterinary management built with Angular.",
    stack: ["Angular", "TypeScript"],
    image: {
      src: "/images/projects/veterinaria-angular.jpg",
      alt: "Screenshot of the academic veterinary project built with Angular",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/Angular-VeterinariaMascotaFeliz",
        kind: "github",
      },
    ],
    featured: false,
    category: "academico",
  },
  {
    id: "veterinaria-net",
    title: "MascotaFeliz .NET",
    description:
      "Academic web application for veterinary management built with .NET.",
    stack: [".NET"],
    image: {
      src: "/images/projects/veterinaria-net.jpg",
      alt: "Screenshot of the academic MascotaFeliz project built with .NET",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/MascotaFeliz.Net",
        kind: "github",
      },
      {
        label: "Demo",
        href: "http://www.veterinarianet.somee.com",
        kind: "demo",
      },
    ],
    featured: false,
    category: "academico",
  },
  {
    id: "peliculas-react",
    title: "Movies (React)",
    description:
      "Movie catalog with search, genre filtering and pagination over The Movie Database API, built with React and Bootstrap.",
    stack: ["React", "Bootstrap", "TMDB API"],
    image: {
      src: "/images/projects/peliculas-react.jpg",
      alt: "Screenshot of the React movie catalog, with movie cards and a search box",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/proyectto-peliculas-react",
        kind: "github",
      },
      {
        label: "Demo",
        href: "https://kevinospinal.github.io/proyectto-peliculas-react/",
        kind: "demo",
      },
    ],
    featured: false,
    category: "academico",
  },
  {
    id: "peliculas-web",
    title: "Movies (JavaScript)",
    description:
      "Movie and series catalog with search, genres, ratings and pagination over The Movie Database API, built without a framework: HTML, CSS and JavaScript.",
    stack: ["HTML5", "CSS3", "JavaScript", "TMDB API"],
    image: {
      src: "/images/projects/peliculas-web.jpg",
      alt: "Screenshot of the JavaScript movie catalog, with cards, ratings and a search box",
    },
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/Pagina-Web-de-peliculas",
        kind: "github",
      },
    ],
    featured: false,
    category: "academico",
  },
];
