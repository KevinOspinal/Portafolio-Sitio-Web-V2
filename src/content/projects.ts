import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "dashboard-desperdicio",
    title: "Dashboard de Desperdicio",
    description:
      "Dashboard de trazabilidad de desperdicio en producción industrial, usado internamente en planta para monitorear y reducir pérdidas de material.",
    role: "Full Stack Developer",
    stack: ["Nuxt 4", "Vuetify 3", "Node.js", "PostgreSQL"],
    // Proyecto interno de Plafilm sin demo pública. Si se agrega una captura
    // anonimizada más adelante, va en public/images/projects/dashboard-desperdicio.jpg
    // y se referencia aquí como { src: "...", alt: "..." }.
    links: [],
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
  },
  {
    id: "portafolio-web",
    title: "Este portafolio",
    description:
      "Este mismo sitio: un portafolio construido con arquitectura por features, contenido tipado y documentación de decisiones técnicas — la mejor forma de mostrar cómo desarrollo software, no solo qué desarrollo.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vitest"],
    links: [
      {
        label: "Código fuente",
        href: "https://github.com/KevinOspinal/Portafolio-Sitio-Web-V2",
        kind: "github",
      },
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
      "Página académica de catálogo de películas construida con React.",
    stack: ["React"],
    image: {
      src: "/images/projects/peliculas-react.png",
      alt: "Captura del proyecto académico de catálogo de películas en React",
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
];
