import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "plafilm",
    company: "Plastic Films Internacional S.A.",
    role: "Full Stack Developer",
    location: "Palmira, Valle del Cauca, Colombia · Híbrido",
    startDate: "2025-03",
    endDate: null,
    summary:
      "Lidero el desarrollo e integración de soluciones tecnológicas que optimizan procesos industriales críticos, combinando frontend moderno con sistemas backend seguros y escalables.",
    highlights: [
      "Frontend con Vue.js, React y Next.js; backend con Python (Flask), Java (Spring Boot) y Node.js.",
      "Dashboards industriales de trazabilidad de desperdicio en producción (Nuxt + Vuetify), integrados con sistemas MES/SGP.",
      "APIs seguras integradas con MySQL y PostgreSQL, manteniendo integridad de datos y trazabilidad de procesos.",
      "Administración de servidores, despliegues en AWS y Docker, y monitoreo de disponibilidad del sistema.",
      "Colaboración multidisciplinaria promoviendo buenas prácticas de Git y documentación técnica.",
    ],
    stack: [
      "Vue",
      "React",
      "Next.js",
      "Node.js",
      "Python (Flask)",
      "Java (Spring Boot)",
      "MySQL",
      "PostgreSQL",
      "AWS",
      "Redis",
      "Docker",
      "Linux",
    ],
  },
  {
    id: "baxter",
    company: "Baxter International",
    role: "IT Validation Analyst QA",
    location: "Cali, Valle del Cauca, Colombia",
    startDate: "2024-03",
    endDate: "2025-03",
    summary:
      "Validación de sistemas computarizados en un entorno farmacéutico altamente regulado, garantizando cumplimiento normativo, seguridad e integridad de los sistemas críticos.",
    highlights: [
      "Validación de sistemas computarizados bajo CFR21 Part 11 y GAMP 5.",
      "Ejecución y documentación de protocolos DQ/IQ/OQ/PQ.",
      "Administración de roles de usuario, control de accesos, backups y pistas de auditoría.",
      "Soporte de infraestructura: redes TCP/IP, cableado UTP y tecnologías inalámbricas.",
      "Optimización de consultas SQL con ~30% de mejora en tiempos de respuesta.",
    ],
    stack: ["SQL", "CFR21 Part 11", "GAMP 5", "Networking", "Data Integrity"],
  },
  {
    id: "unicatolica-fullstack",
    company: "Universidad Unicatólica",
    role: "Full Stack Developer",
    location: "Cali, Valle del Cauca, Colombia · Remoto",
    startDate: "2023-02",
    endDate: "2023-11",
    summary:
      'Lideré el desarrollo end-to-end de una plataforma web para el evento institucional "Semana de la Ingeniería", que permitía a estudiantes inscribirse a conferencias e interactuar con proyectos académicos en línea.',
    highlights: [
      "Modelado de base de datos con el Modelo Entidad-Relación (MER) para una estructura escalable y mantenible.",
      "Frontend con React (Vite) y Bootstrap; backend con Node.js y Express, usando MySQL.",
      "Autenticación de usuarios (JWT), registro a conferencias y listados interactivos de proyectos.",
      "Coordinación con equipos académicos y técnicos para alinear el desarrollo con los requerimientos del evento.",
    ],
    stack: [
      "React",
      "Vite",
      "Bootstrap",
      "Node.js",
      "Express",
      "MySQL",
      "AWS",
      "JWT",
    ],
  },
  {
    id: "vetemascota-floraria",
    company: "VeteMascota Floraria",
    role: "Frontend Developer",
    location: "Cali, Valle del Cauca, Colombia · Remoto",
    startDate: "2022-06",
    endDate: "2022-09",
    summary:
      "Responsable de crear interfaces atractivas y garantizar una experiencia de usuario óptima para una aplicación de gestión veterinaria.",
    highlights: [
      "Diseño de interfaces intuitivas y accesibles, enfocadas en la gestión eficiente de una clínica veterinaria.",
      "Integración con APIs de backend y optimización de rendimiento y tiempos de carga.",
    ],
    stack: ["React", "MySQL"],
  },
  {
    id: "unicatolica-frontend",
    company: "Universidad Unicatólica",
    role: "Frontend Developer",
    location: "Cali, Valle del Cauca, Colombia",
    startDate: "2022-03",
    endDate: "2022-05",
    summary:
      "Contribuí al desarrollo de proyectos internos de la universidad, enfocado en mejorar la experiencia de usuario de las aplicaciones.",
    highlights: [
      "Diseño de interfaces intuitivas aplicando principios de usabilidad y accesibilidad.",
      "Colaboración con equipos multidisciplinarios para integrar frontend y backend.",
    ],
    stack: ["HTML5", "CSS3"],
  },
];
