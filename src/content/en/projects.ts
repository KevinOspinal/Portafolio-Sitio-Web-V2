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
    // Screenshots from Fogón Andino, the demo business: fictional data, nothing
    // from a real customer.
    screenshots: [
      {
        src: "/images/projects/zenda/ingreso.webp",
        caption: "Business sign-in",
        alt: "Zenda sign-in screen, with the brand panel summarizing tables, kitchen, cash register and deliveries, and the business sign-in form",
      },
      {
        src: "/images/projects/zenda/celular.webp",
        caption: "Waiter and courier views on mobile",
        alt: "Three Zenda screens on a phone: the table map with each table's status, taking an order from the menu, and a delivery with the address, Google Maps and Waze shortcuts and the amount to collect",
      },
      {
        src: "/images/projects/zenda/cocina.webp",
        caption: "Real-time kitchen display",
        alt: "Dark-mode kitchen display with tickets in three columns, pending, preparing and ready, and the waiting time for each table",
      },
      {
        src: "/images/projects/zenda/caja.webp",
        caption: "Shift register with active deliveries",
        alt: "Zenda cash register with an open shift, shortcuts for counter sales and new deliveries, shift totals and the deliveries in progress with their courier",
      },
      {
        src: "/images/projects/zenda/cobro.webp",
        caption: "Checkout with tips and split payments",
        alt: "Checkout dialog for a table with the suggested tip, payment methods and quick bill buttons to work out the change",
      },
      {
        src: "/images/projects/zenda/reportes.webp",
        caption: "Reports for the owner",
        alt: "Monthly reports with sales, number of sales, average ticket and tips, plus sales-by-hour and sales-by-day charts",
      },
      {
        src: "/images/projects/zenda/inventario.webp",
        caption: "Inventory with stock alerts",
        alt: "Inventory by category with each product's stock, low-stock alerts and purchase, waste and adjustment actions",
      },
    ],
    links: [
      {
        label: "Demo",
        href: "https://zenda-2.seenode.app",
        kind: "demo",
      },
    ],
    sourceNote: "Private code · commercial product",
    featured: true,
    category: "profesional",
  },
  {
    id: "superzenda",
    title: "SuperZenda",
    description:
      "Zenda's edition for multi-register supermarkets and mini-markets, built on the same multi-tenant system: the business type drives its modules, plans and branding, and the API rejects routes from the other niche. Fast checkout with a barcode scanner, sale by weight from scale labels and supervisor PIN approvals; per-register shifts with cash drops, payouts and cash count; supplier purchases with cost, a stock ledger, inventory counts from a phone and per-product margin; loyalty points, promotions the register applies on its own and EAN-13 shelf labels. It is a PWA that keeps selling offline: the catalog lives in IndexedDB via Dexie and queued sales sync on their own when the connection returns, never duplicated thanks to idempotency keys.",
    role: "Full Stack Developer",
    stack: [
      "Nuxt 4",
      "Vue 3",
      "JavaScript",
      "Nuxt UI",
      "Tailwind CSS 4",
      "Pinia",
      "PWA",
      "Dexie",
      "Node.js",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Zod",
      "ExcelJS",
      "Vitest",
    ],
    screenshots: [
      {
        src: "/images/projects/superzenda/ingreso.webp",
        caption: "Supermarket sign-in",
        alt: "SuperZenda sign-in screen, with the brand panel for supermarkets and mini-markets and the business sign-in form",
      },
      {
        src: "/images/projects/superzenda/vender.webp",
        caption: "Fast checkout: scan and charge",
        alt: "Checkout screen with scanned products, one sold by weight, promotions applied automatically, the total in large type and the quick keys",
      },
      {
        src: "/images/projects/superzenda/cobro.webp",
        caption: "Pay by cash, card, transfer or points",
        alt: "Checkout dialog with the payment methods, including paying with loyalty points, and quick bill buttons to work out the change",
      },
      {
        src: "/images/projects/superzenda/cajas.webp",
        caption: "Per-register shifts with cash drops and payouts",
        alt: "Register 1 with an open shift: shortcuts to sell, drop cash, record a payout and open the drawer, plus shift totals and what was collected by each method",
      },
      {
        src: "/images/projects/superzenda/reportes.webp",
        caption: "Owner dashboard with margin",
        alt: "Daily reports with sales, number of sales, average ticket, margin and voids, plus sales-by-hour and payment-method charts",
      },
      {
        src: "/images/projects/superzenda/compras.webp",
        caption: "Supplier purchases with cost",
        alt: "Recording a purchase by scanning products, with each one's quantity, unit cost and margin, the supplier and payment on credit",
      },
      {
        src: "/images/projects/superzenda/etiquetas.webp",
        caption: "Shelf labels with barcodes",
        alt: "Labels screen with the added products and a preview of a shelf label with price, promotion and barcode",
      },
      {
        src: "/images/projects/superzenda/sin-internet.webp",
        caption: "Checkout keeps selling offline",
        alt: "Checkout screen while offline, with the notice that sales are stored on the device and sent automatically when the connection returns",
      },
    ],
    links: [],
    sourceNote: "Private code · commercial product",
    featured: true,
    category: "profesional",
  },
  {
    id: "prendix",
    title: "Prendix",
    description:
      "Cloud POS and inventory for clothing stores in Colombia, sold as a subscription to many stores. Every garment is tracked by size and color with its own SKU and EAN-13 barcode, and sold by scanning with a barcode gun or the phone camera, with split payments (cash, Nequi, Daviplata, card) and a printed or WhatsApp receipt. It includes a register closed by counting the cash, purchases with a stock ledger, labels, exchanges with owner approval and profit and turnover reports by size and color. Each store is isolated with PostgreSQL Row-Level Security, and a platform console manages stores, plans and an audited support mode.",
    role: "Full Stack Developer",
    stack: [
      "Nuxt 4",
      "Vue 3",
      "TypeScript",
      "Nuxt UI",
      "Tailwind CSS 4",
      "Pinia",
      "TanStack Query",
      "PWA",
      "NestJS",
      "Drizzle ORM",
      "PostgreSQL",
      "Zod",
      "Turborepo",
      "Vitest",
      "Playwright",
      "Docker",
    ],
    screenshots: [
      {
        src: "/images/projects/prendix/inicio.webp",
        caption: "Store home",
        alt: "Prendix home for the owner of Boutique Alameda, with today's, this week's and this month's sales, the register status, the last-7-days chart and the inventory value",
      },
      {
        src: "/images/projects/prendix/vender.webp",
        caption: "Selling by scanning garments",
        alt: "Sell screen with three scanned garments in the cart, each with its size and color, the search by name or barcode, the scan-with-camera button and the total",
      },
      {
        src: "/images/projects/prendix/cobro.webp",
        caption: "Split payments and change",
        alt: "Checkout dialog with cash, Nequi, Daviplata, bank transfer and card payment methods, a 200,000-peso cash payment and the change due",
      },
      {
        src: "/images/projects/prendix/celular.webp",
        caption: "Also on the phone",
        alt: "Three Prendix screens on a phone: the home with sales, a sale with its cart and the register with the shift's cash movements",
      },
      {
        src: "/images/projects/prendix/tallas-colores.webp",
        caption: "Sizes and colors with barcodes",
        alt: "Jeans detail with its size and color variants, each with its SKU, barcode, price, cost and units in stock",
      },
      {
        src: "/images/projects/prendix/etiquetas.webp",
        caption: "Printable labels",
        alt: "Labels screen with three scanned garments, how many labels to print for each and the option to print one per unit in stock",
      },
      {
        src: "/images/projects/prendix/caja.webp",
        caption: "Register with float, cash in and cash out",
        alt: "Register with the shift opened by the cashier, the float, the shift's cash in and cash out and the list of cash movements",
      },
      {
        src: "/images/projects/prendix/reportes.webp",
        caption: "Monthly sales and profit",
        alt: "Monthly sales and profit report with net sales, exchanges, gross profit with its margin and cost of goods sold",
      },
      {
        src: "/images/projects/prendix/plataforma.webp",
        caption: "Platform console",
        alt: "Platform console with the stores using Prendix, their plan, their users and their sales this month",
      },
    ],
    links: [],
    sourceNote: "Private code · commercial product",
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
    id: "billetera",
    title: "Lúmina Finance",
    description:
      "Personal finance app that shows clearly where your money goes: bank accounts, cash, credit cards and loans in Colombian pesos, dollars or euros, monthly budgets that warn you before you overspend, and reports that compare periods. Balances are never stored: they are computed from the transactions, and each one keeps its exchange rate so past reports never change. Full-stack with Next.js Server Actions and plain SQL on PostgreSQL, where composite keys prevent using another person's data. Custom sessions stored in the database, login attempt limits, hand-built SVG charts and tests against a real database on every push.",
    role: "Full Stack Developer",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "PostgreSQL",
      "SQL",
      "Zod",
      "bcrypt",
      "Vitest",
      "Docker",
      "GitHub Actions",
    ],
    screenshots: [
      {
        src: "/images/projects/lumina/panel.webp",
        caption: "Dashboard with balance, income and expenses",
        alt: "Lúmina dashboard with the available balance, the month's income and expenses, an exceeded-budget notice, the income and expense chart and the breakdown by category",
      },
      {
        src: "/images/projects/lumina/registrar.webp",
        caption: "Logging an expense in seconds",
        alt: "Dialog to log a transaction with the amount, categories with icons, the account, the date and a description",
      },
      {
        src: "/images/projects/lumina/movimientos.webp",
        caption: "Transactions with filters",
        alt: "Transaction list with filters by description, type, category, account and dates, plus income and expense totals",
      },
      {
        src: "/images/projects/lumina/cuentas.webp",
        caption: "Accounts, cards and debts",
        alt: "Accounts with the available balance, debts and net worth, and a card each for the bank account, cash, credit card and savings",
      },
      {
        src: "/images/projects/lumina/presupuestos.webp",
        caption: "Monthly budgets",
        alt: "This month's budgets with the total limit, spent and available amounts, and each category's progress, one of them exceeded",
      },
      {
        src: "/images/projects/lumina/reportes.webp",
        caption: "Reports by period",
        alt: "November report with income, expenses, net savings and coverage, the income and expense chart and the breakdown by category",
      },
      {
        src: "/images/projects/lumina/celular.webp",
        caption: "Also on the phone",
        alt: "Three Lúmina screens on a phone: the dashboard, the accounts and the budgets",
      },
      {
        src: "/images/projects/lumina/modo-oscuro.webp",
        caption: "Dark mode",
        alt: "Lúmina dashboard in dark mode, with the balance, the charts and the expense breakdown",
      },
    ],
    links: [
      {
        label: "Source code",
        href: "https://github.com/KevinOspinal/billetera",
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
