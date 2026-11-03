import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "mes-produccion-en-linea",
    title: "MES — Producción en línea",
    description:
      "Manufacturing Execution System de planta: monitorea, controla y optimiza los procesos productivos en tiempo real. Es el sistema transaccional central —órdenes de producción, estado y paradas de máquina, turnos, mantenimiento, calidad y programación— con autenticación JWT y permisos dinámicos por rol. Backend APIFlask con WebSocket y Redis para el tiempo real, PostgreSQL versionado con Alembic, e integraciones con el ERP legacy de la planta, un CMS headless de catálogos y un servidor FTP de laboratorio.",
    role: "Full Stack Developer",
    // Stack curado: las piezas que definen la arquitectura, no cada dependencia.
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
    // Sistema interno de Plafilm: sin repositorio público y sin captura real —
    // la pantalla muestra órdenes y datos de producción en vivo. La portada es
    // una réplica esquemática en CSS (ver ProjectVisual).
    links: [],
    featured: true,
    category: "profesional",
  },
  {
    id: "dashboard-desperdicio",
    title: "Dashboard de Desperdicio",
    description:
      "Dashboard end-to-end de trazabilidad de desperdicio en producción industrial, usado en planta para monitorear y reducir pérdidas de material. Backend Flask con API REST y WebSocket que consolida dos bases PostgreSQL (ERP y MES), procesa con pandas y refresca caché mediante tareas programadas; frontend Nuxt 4 que lo consume a través de su capa Nitro como proxy. Desplegado en Docker detrás de Nginx con TLS.",
    role: "Full Stack Developer",
    // Stack curado, no exhaustivo: se listan las piezas que definen la
    // arquitectura (tiempo real, datos, infraestructura), no cada dependencia.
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
    // Sin `image` a propósito: es un sistema interno de Plafilm y la captura real
    // expondría cifras de producción. La portada es una réplica esquemática en CSS
    // (ver ProjectVisual) que reproduce la composición sin los datos.
    links: [],
    featured: true,
    category: "profesional",
  },
  {
    id: "zenda",
    title: "Zenda",
    description:
      "SaaS multi-negocio para restaurantes y cafeterías en Colombia que cubre todo el ciclo de venta: mesas, pedidos, comandas de cocina en tiempo real, caja con arqueo y pagos mixtos, domicilios con liquidación del domiciliario y reportes para el dueño, con seis roles y permisos por rol. Backend Express 5 con Prisma sobre PostgreSQL, que aísla cada negocio con Row-Level Security; sesión JWT con refresh token rotativo, validación con Zod y dinero en decimales exactos. Frontend Nuxt 4 pensado primero para el celular, con Nuxt UI y sincronizado por Socket.IO. Más de 580 pruebas automatizadas y un piloto desplegado en Seenode.",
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
      alt: "Pantalla de ingreso de Zenda, con el panel de la marca que resume mesas, cocina, caja y domicilios, y el formulario de acceso del negocio",
    },
    links: [
      {
        label: "Código fuente",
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
      "Plataforma web de billetera digital, full-stack sobre el App Router de Next.js: autenticación propia con contraseñas hasheadas y sesión JWT en cookie, rutas protegidas por middleware y una API de route handlers sobre PostgreSQL con transacciones SQL. Cubre cuentas y transferencias, movimientos con filtros y paginación, presupuestos y reportes, con un panel cuyas gráficas están construidas a mano en SVG, sin librería de charts.",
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
      alt: "Panel de Lúmina Finance con saldo disponible, gráfico de ingresos vs. gastos y desglose de gastos por categoría",
    },
    // Apunta a la rama, no a `main`: en main solo está el scaffold inicial de
    // create-next-app. Cuando `stag-creado-backend` se integre a main, este href
    // vuelve a ser la raíz del repo.
    links: [
      {
        label: "Código fuente",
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
      "Sistema web de gestión de pedidos para una empresa de equipos de cómputo: registro de clientes, inventario de equipos y pedidos de alquiler, mantenimiento, reparación o venta, con detalle por línea (equipo, cantidad, precio y fechas). Arquitectura cliente-servidor en dos aplicaciones npm independientes que se comunican por API REST, con autenticación JWT en cookie httpOnly y consultas SQL escritas a mano, sin ORM.",
    // El repositorio es de otro desarrollador y el trabajo fue compartido:
    // dejarlo explícito evita que el rol se lea como autoría completa.
    role: "Full Stack Developer · proyecto en equipo",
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
      alt: "Pantalla de inicio de sesión de PCCONECT, con la propuesta de valor del sistema de gestión de pedidos y el formulario de acceso",
    },
    links: [
      {
        label: "Código fuente",
        href: "https://github.com/jhumanez099/Pcconect",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "semana-ingenieria",
    title: "Semana de la Ingeniería",
    description:
      "Plataforma web para el evento institucional de Unicatólica: catálogo de conferencias, eventos y proyectos, con inscripción en línea y control de cupos por actividad. Arquitectura cliente-servidor en dos aplicaciones npm independientes que se comunican por HTTP, con autenticación JWT en cookie, Context API y rutas protegidas por rol.",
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
      alt: "Portada de la plataforma Semana de la Ingeniería, con la descripción del evento y las tarjetas de conferencias con cupos e inscripción",
    },
    links: [
      {
        label: "Código fuente",
        href: "https://github.com/KevinOspinal/Semana-Ingeneria",
        kind: "github",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "mi-boda",
    title: "Mi Boda — Invitación digital",
    description:
      "Sitio de invitación de boda con enlace personal por invitado: cada persona entra con su propio código, confirma asistencia y se le revela la mesa que tiene asignada. Full-stack en Nuxt con API en Nitro validada con Zod sobre PostgreSQL en Supabase, con migraciones versionadas para invitados, confirmaciones, mesas y asientos. La capa de experiencia suma animaciones con GSAP, audio y cuenta regresiva, respetando siempre la preferencia de movimiento reducido.",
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
      alt: "Portada de la invitación digital de boda, con la fecha, los nombres de los novios y el acceso a la invitación demo",
    },
    // OJO: a fecha de hoy el repositorio es privado y esta URL responde 404 a
    // quien no sea su dueño. Hay que hacerlo público para que el enlace sirva.
    links: [
      {
        label: "Código fuente",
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
      "Mini panel de contact center con arquitectura backend en 4 capas y frontend en Nuxt, diseñado con manejo explícito de zona horaria UTC-5 como restricción del negocio.",
    stack: ["Node.js", "Express", "PostgreSQL", "Nuxt", "Vuetify 3"],
    // TODO(kevin): agregar aquí los links de GitHub/demo cuando estén disponibles.
    links: [],
    featured: true,
    category: "profesional",
    hidden: true,
  },
  {
    id: "portafolio-web",
    title: "Este portafolio",
    description:
      "Este mismo sitio: un portafolio construido con arquitectura por features, contenido tipado y documentación de decisiones técnicas — la mejor forma de mostrar cómo desarrollo software, no solo qué desarrollo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vitest"],
    // Sólo la documentación: lo que este proyecto demuestra no es el código en
    // sí, sino cómo se razonan y se dejan escritas las decisiones técnicas.
    links: [
      {
        label: "Arquitectura",
        href: "https://github.com/KevinOspinal/Portafolio-Sitio-Web-V2/blob/main/ARCHITECTURE.md",
        kind: "docs",
      },
      {
        label: "Decisiones técnicas",
        href: "https://github.com/KevinOspinal/Portafolio-Sitio-Web-V2/blob/main/DECISIONS.md",
        kind: "docs",
      },
    ],
    featured: true,
    category: "profesional",
  },
  {
    id: "veterinaria-angular",
    title: "Veterinaria (Angular)",
    description:
      "Aplicación web académica de gestión veterinaria construida con Angular.",
    stack: ["Angular", "TypeScript"],
    image: {
      src: "/images/projects/veterinaria-angular.jpg",
      alt: "Captura del proyecto académico de veterinaria en Angular",
    },
    links: [
      {
        label: "Código fuente",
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
      "Aplicación web académica de gestión veterinaria construida con .NET.",
    stack: [".NET"],
    image: {
      src: "/images/projects/veterinaria-net.jpg",
      alt: "Captura del proyecto académico MascotaFeliz en .NET",
    },
    links: [
      {
        label: "Código fuente",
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
    title: "Películas (React)",
    description:
      "Catálogo de películas con búsqueda, filtro por géneros y paginación sobre la API de The Movie Database, construido con React y Bootstrap.",
    stack: ["React", "Bootstrap", "TMDB API"],
    image: {
      src: "/images/projects/peliculas-react.jpg",
      alt: "Captura del catálogo de películas en React, con tarjetas de películas y buscador",
    },
    links: [
      {
        label: "Código fuente",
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
    title: "Películas (JavaScript)",
    description:
      "Catálogo de películas y series con búsqueda, géneros, valoraciones y paginación sobre la API de The Movie Database, construido sin framework: HTML, CSS y JavaScript.",
    stack: ["HTML5", "CSS3", "JavaScript", "TMDB API"],
    image: {
      src: "/images/projects/peliculas-web.jpg",
      alt: "Captura del catálogo de películas en JavaScript, con tarjetas, valoraciones y buscador",
    },
    links: [
      {
        label: "Código fuente",
        href: "https://github.com/KevinOspinal/Pagina-Web-de-peliculas",
        kind: "github",
      },
    ],
    featured: false,
    category: "academico",
  },
];
