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
    // Capturas de la app con Fogón Andino, el negocio de demostración: datos
    // ficticios, nada de un cliente real.
    screenshots: [
      {
        src: "/images/projects/zenda/ingreso.webp",
        caption: "Ingreso al negocio",
        alt: "Pantalla de ingreso de Zenda, con el panel de la marca que resume mesas, cocina, caja y domicilios, y el formulario de acceso del negocio",
      },
      {
        src: "/images/projects/zenda/celular.webp",
        caption: "Mesero y domiciliario desde el celular",
        alt: "Tres pantallas de Zenda en el celular: el mapa de mesas con su estado, la toma de un pedido desde el menú y la entrega de un domicilio con la dirección, accesos a Google Maps y Waze y el valor a cobrar",
      },
      {
        src: "/images/projects/zenda/cocina.webp",
        caption: "Pantalla de cocina en tiempo real",
        alt: "Pantalla de cocina en modo oscuro con las comandas en tres columnas, pendiente, preparando y listo, y el tiempo de espera de cada mesa",
      },
      {
        src: "/images/projects/zenda/caja.webp",
        caption: "Caja del turno con domicilios en curso",
        alt: "Caja de Zenda con el turno abierto, accesos a venta de mostrador y nuevo domicilio, los totales del turno y los domicilios en curso con su domiciliario",
      },
      {
        src: "/images/projects/zenda/cobro.webp",
        caption: "Cobro con propina y pagos mixtos",
        alt: "Diálogo de cobro de una mesa con la propina sugerida, los métodos de pago y los billetes rápidos para calcular el cambio",
      },
      {
        src: "/images/projects/zenda/reportes.webp",
        caption: "Reportes para el dueño",
        alt: "Reportes del mes con ventas, número de ventas, ticket promedio y propinas, y gráficas de ventas por hora y por día",
      },
      {
        src: "/images/projects/zenda/inventario.webp",
        caption: "Inventario con alertas de existencias",
        alt: "Inventario por categoría con las existencias de cada producto, alertas de stock bajo y acciones de compra, merma y ajuste",
      },
    ],
    links: [
      {
        label: "Demo",
        href: "https://zenda-2.seenode.app",
        kind: "demo",
      },
    ],
    sourceNote: "Código privado · producto comercial",
    featured: true,
    category: "profesional",
  },
  {
    id: "superzenda",
    title: "SuperZenda",
    description:
      "La versión de Zenda para supermercados y minimercados de varias cajas, sobre el mismo sistema multi-negocio: el tipo de negocio decide sus módulos, planes y marca, y el API rechaza las rutas del otro nicho. Caja rápida con lector de código de barras, venta por peso con etiquetas de balanza y autorizaciones con el PIN del supervisor; turno, retiros, egresos y arqueo por cada caja; compras a proveedores con costo, kardex, conteo desde el celular y margen por producto; puntos por compra, promociones que la caja aplica sola y etiquetas de góndola con EAN-13. Es una PWA que sigue vendiendo sin internet: el catálogo vive en IndexedDB con Dexie y las ventas guardadas se envían solas al volver la conexión, sin duplicarse gracias a claves de idempotencia.",
    role: "Full Stack Developer",
    // Stack curado: lo propio de SuperZenda (PWA sin conexión, Excel) sobre la
    // base que comparte con Zenda.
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
    // Capturas con Supermercado El Ahorro, el negocio de demostración, tomadas
    // con el API simulado de los manuales: datos ficticios.
    screenshots: [
      {
        src: "/images/projects/superzenda/ingreso.webp",
        caption: "Ingreso al supermercado",
        alt: "Pantalla de ingreso de SuperZenda, con el panel de la marca para supermercados y minimercados y el formulario de acceso del negocio",
      },
      {
        src: "/images/projects/superzenda/vender.webp",
        caption: "Caja rápida: escanear y cobrar",
        alt: "Pantalla Vender con los productos escaneados, uno vendido por peso, promociones aplicadas solas, el total en grande y las teclas rápidas",
      },
      {
        src: "/images/projects/superzenda/cobro.webp",
        caption: "Cobro en efectivo, tarjeta, transferencia o puntos",
        alt: "Diálogo de cobro con los métodos de pago, incluido el pago con puntos, y los billetes rápidos para calcular el cambio",
      },
      {
        src: "/images/projects/superzenda/cajas.webp",
        caption: "Turno por caja con retiros y egresos",
        alt: "Caja 1 con el turno abierto: accesos a vender, retiro, egreso y abrir el cajón, los totales del turno y lo cobrado con cada método",
      },
      {
        src: "/images/projects/superzenda/reportes.webp",
        caption: "Tablero del dueño con margen",
        alt: "Reportes del día con ventas, número de ventas, ticket promedio, margen y anulaciones, y las gráficas de ventas por hora y métodos de pago",
      },
      {
        src: "/images/projects/superzenda/compras.webp",
        caption: "Compras a proveedores con costo",
        alt: "Registro de una compra escaneando productos, con la cantidad, el costo unitario y la ganancia de cada uno, el proveedor y el pago a crédito",
      },
      {
        src: "/images/projects/superzenda/etiquetas.webp",
        caption: "Etiquetas de góndola con código de barras",
        alt: "Pantalla de etiquetas con los productos agregados y la vista previa de una etiqueta de góndola con precio, promoción y código de barras",
      },
      {
        src: "/images/projects/superzenda/sin-internet.webp",
        caption: "La caja sigue vendiendo sin internet",
        alt: "Pantalla Vender sin conexión, con el aviso de que las ventas se guardan en el equipo y se envían solas al volver el internet",
      },
    ],
    // Sin demo propia todavía: el enlace de Zenda abre el ingreso de
    // restaurantes.
    links: [],
    sourceNote: "Código privado · producto comercial",
    featured: true,
    category: "profesional",
  },
  {
    id: "prendix",
    title: "Prendix",
    description:
      "POS e inventario en la nube para tiendas de ropa en Colombia, vendido por suscripción a varias tiendas. Cada prenda se maneja por talla y color con su SKU y código de barras EAN-13, y se vende escaneando con la pistola o la cámara del celular, con pagos mixtos (efectivo, Nequi, Daviplata, tarjeta) y recibo impreso o por WhatsApp. Incluye caja que se cierra contando el efectivo, compras con kardex, etiquetas, cambios con aprobación de la dueña y reportes de utilidad y rotación por talla y color. Cada tienda queda aislada con Row-Level Security de PostgreSQL, y una consola de plataforma administra tiendas, planes y un modo soporte auditado.",
    role: "Full Stack Developer",
    // Stack curado: monorepo con Turborepo, esquemas Zod compartidos entre el
    // API y la web, y pruebas e2e en escritorio y Android.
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
    // Capturas con Boutique Alameda, una tienda de demostración con datos
    // ficticios cargada en una base aparte: no se muestra ningún cliente real.
    screenshots: [
      {
        src: "/images/projects/prendix/inicio.webp",
        caption: "Inicio de la tienda",
        alt: "Inicio de Prendix para la dueña de Boutique Alameda, con las ventas de hoy, de la semana y del mes, el estado de la caja, la gráfica de los últimos 7 días y el valor del inventario",
      },
      {
        src: "/images/projects/prendix/vender.webp",
        caption: "Vender escaneando las prendas",
        alt: "Pantalla Vender con tres prendas escaneadas en el carrito, cada una con su talla y color, el buscador por nombre o código, el botón para escanear con la cámara y el total",
      },
      {
        src: "/images/projects/prendix/cobro.webp",
        caption: "Cobro con pagos mixtos y vuelto",
        alt: "Diálogo de cobro con los medios de pago efectivo, Nequi, Daviplata, transferencia y tarjeta, un pago en efectivo de 200.000 pesos y el vuelto calculado",
      },
      {
        src: "/images/projects/prendix/celular.webp",
        caption: "También en el celular",
        alt: "Tres pantallas de Prendix en el celular: el inicio con las ventas, la venta con el carrito y la caja con los movimientos del turno",
      },
      {
        src: "/images/projects/prendix/tallas-colores.webp",
        caption: "Tallas y colores con código de barras",
        alt: "Detalle de un jean con sus variantes por talla y color, cada una con su SKU, su código de barras, el precio, el costo y las unidades en stock",
      },
      {
        src: "/images/projects/prendix/etiquetas.webp",
        caption: "Etiquetas para imprimir",
        alt: "Pantalla de etiquetas con tres prendas escaneadas, la cantidad de etiquetas de cada una y las opciones para imprimir una por unidad en stock",
      },
      {
        src: "/images/projects/prendix/caja.webp",
        caption: "Caja con base, ingresos y egresos",
        alt: "Caja con el turno abierto por la cajera, la base, los ingresos y egresos del turno y la lista de movimientos de caja",
      },
      {
        src: "/images/projects/prendix/reportes.webp",
        caption: "Ventas y utilidad del mes",
        alt: "Reporte de ventas y utilidad del mes con las ventas netas, los cambios, la utilidad bruta con su margen y el costo de lo vendido",
      },
      {
        src: "/images/projects/prendix/plataforma.webp",
        caption: "Consola de la plataforma",
        alt: "Panel de plataforma con las tiendas que usan Prendix, su plan, sus usuarios y sus ventas del mes",
      },
    ],
    links: [],
    sourceNote: "Código privado · producto comercial",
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
    id: "billetera",
    title: "Lúmina Finance",
    description:
      "App de finanzas personales para ver con claridad a dónde va el dinero: cuentas, efectivo, tarjetas y préstamos en pesos, dólares o euros, presupuestos mensuales que avisan antes de pasarse y reportes que comparan periodos. El saldo nunca se guarda: se calcula desde los movimientos, y cada uno conserva su tasa de cambio para que los reportes viejos no cambien. Full-stack con Server Actions de Next.js y SQL directo sobre PostgreSQL, donde llaves compuestas impiden usar datos de otra persona. Sesiones propias guardadas en la base, límite de intentos de ingreso, gráficas SVG hechas a mano y pruebas contra una base real en cada push.",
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
    // Capturas con Ana Ruiz, la cuenta de demostración de `scripts/seed.mjs`:
    // datos ficticios.
    screenshots: [
      {
        src: "/images/projects/lumina/panel.webp",
        caption: "Panel con saldo, ingresos y gastos",
        alt: "Panel de Lúmina con el saldo disponible, los ingresos y gastos del mes, el aviso de un presupuesto excedido, la gráfica de ingresos y gastos y el desglose por categoría",
      },
      {
        src: "/images/projects/lumina/registrar.webp",
        caption: "Registrar un gasto en segundos",
        alt: "Ventana para registrar un movimiento con el monto, las categorías con su ícono, la cuenta, la fecha y el concepto",
      },
      {
        src: "/images/projects/lumina/movimientos.webp",
        caption: "Movimientos con filtros",
        alt: "Lista de transacciones con filtros por concepto, tipo, categoría, cuenta y fechas, y los totales de ingresos y gastos",
      },
      {
        src: "/images/projects/lumina/cuentas.webp",
        caption: "Cuentas, tarjetas y deudas",
        alt: "Cuentas con el saldo disponible, las deudas y el patrimonio, y una tarjeta para la cuenta bancaria, el efectivo, la tarjeta de crédito y el ahorro",
      },
      {
        src: "/images/projects/lumina/presupuestos.webp",
        caption: "Presupuestos mensuales",
        alt: "Presupuestos del mes con el límite total, lo gastado y lo disponible, y el avance de cada categoría, una de ellas excedida",
      },
      {
        src: "/images/projects/lumina/reportes.webp",
        caption: "Reportes por periodo",
        alt: "Reporte de noviembre con ingresos, gastos, ahorro neto y cobertura, la gráfica de ingresos y gastos y la distribución por categoría",
      },
      {
        src: "/images/projects/lumina/celular.webp",
        caption: "También en el celular",
        alt: "Tres pantallas de Lúmina en el celular: el panel, las cuentas y los presupuestos",
      },
      {
        src: "/images/projects/lumina/modo-oscuro.webp",
        caption: "Modo oscuro",
        alt: "Panel de Lúmina en modo oscuro, con el saldo, las gráficas y el desglose de gastos",
      },
    ],
    links: [
      {
        label: "Código fuente",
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
