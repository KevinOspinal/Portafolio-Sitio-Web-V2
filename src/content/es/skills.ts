import {
  siBootstrap,
  siChartdotjs,
  siCss,
  siDocker,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGsap,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMariadb,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siOpenjdk,
  siPandas,
  siPinia,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siReacthookform,
  siReactquery,
  siReactrouter,
  siRedis,
  siSocketdotio,
  siSqlalchemy,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  siVuedotjs,
  siVuetify,
  siZod,
} from "simple-icons";

import type { BrandIconData, Skill } from "@/types";

function brandIcon(icon: {
  title: string;
  hex: string;
  path: string;
}): BrandIconData {
  return { kind: "brand", title: icon.title, hex: icon.hex, path: icon.path };
}

export const skills: Skill[] = [
  // Frontend
  {
    name: "JavaScript (ES6+)",
    category: "Frontend",
    icon: brandIcon(siJavascript),
  },
  { name: "TypeScript", category: "Frontend", icon: brandIcon(siTypescript) },
  { name: "Vue.js", category: "Frontend", icon: brandIcon(siVuedotjs) },
  { name: "Nuxt", category: "Frontend", icon: brandIcon(siNuxt) },
  { name: "Pinia", category: "Frontend", icon: brandIcon(siPinia) },
  { name: "Vuetify", category: "Frontend", icon: brandIcon(siVuetify) },
  // Nuxt UI no tiene logo propio en simple-icons: usa el de Nuxt.
  { name: "Nuxt UI", category: "Frontend", icon: brandIcon(siNuxt) },
  { name: "React", category: "Frontend", icon: brandIcon(siReact) },
  { name: "Next.js", category: "Frontend", icon: brandIcon(siNextdotjs) },
  {
    name: "React Query",
    category: "Frontend",
    icon: brandIcon(siReactquery),
  },
  {
    name: "React Router",
    category: "Frontend",
    icon: brandIcon(siReactrouter),
  },
  {
    name: "React Hook Form",
    category: "Frontend",
    icon: brandIcon(siReacthookform),
  },
  { name: "Vite", category: "Frontend", icon: brandIcon(siVite) },
  { name: "HTML5", category: "Frontend", icon: brandIcon(siHtml5) },
  { name: "CSS3", category: "Frontend", icon: brandIcon(siCss) },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: brandIcon(siTailwindcss),
  },
  { name: "Bootstrap", category: "Frontend", icon: brandIcon(siBootstrap) },
  { name: "Chart.js", category: "Frontend", icon: brandIcon(siChartdotjs) },
  // Framer Motion no tiene logo propio en simple-icons: usa el de Framer, su creador.
  { name: "Framer Motion", category: "Frontend", icon: brandIcon(siFramer) },
  { name: "GSAP", category: "Frontend", icon: brandIcon(siGsap) },
  { name: "Figma", category: "Frontend", icon: brandIcon(siFigma) },

  // Backend
  {
    name: "Node.js / Express",
    category: "Backend",
    icon: brandIcon(siNodedotjs),
  },
  { name: "Python (Flask)", category: "Backend", icon: brandIcon(siPython) },
  {
    name: "Java (JSP/Servlets)",
    category: "Backend",
    icon: brandIcon(siOpenjdk),
  },
  { name: "Socket.IO", category: "Backend", icon: brandIcon(siSocketdotio) },
  { name: "Prisma", category: "Backend", icon: brandIcon(siPrisma) },
  { name: "SQLAlchemy", category: "Backend", icon: brandIcon(siSqlalchemy) },
  { name: "pandas", category: "Backend", icon: brandIcon(siPandas) },
  { name: "Zod", category: "Backend", icon: brandIcon(siZod) },
  { name: "JWT", category: "Backend", icon: brandIcon(siJsonwebtokens) },
  {
    name: "Microservicios",
    category: "Backend",
    icon: { kind: "generic", name: "Boxes" },
  },

  // Bases de datos
  {
    name: "PostgreSQL",
    category: "Bases de datos",
    icon: brandIcon(siPostgresql),
  },
  { name: "MySQL", category: "Bases de datos", icon: brandIcon(siMysql) },
  { name: "MariaDB", category: "Bases de datos", icon: brandIcon(siMariadb) },
  { name: "Redis", category: "Bases de datos", icon: brandIcon(siRedis) },
  {
    name: "Supabase",
    category: "Bases de datos",
    icon: brandIcon(siSupabase),
  },

  // DevOps
  { name: "Docker", category: "DevOps", icon: brandIcon(siDocker) },
  { name: "Git", category: "DevOps", icon: brandIcon(siGit) },
  { name: "GitHub", category: "DevOps", icon: brandIcon(siGithub) },
  { name: "Linux", category: "DevOps", icon: brandIcon(siLinux) },
  { name: "Nginx", category: "DevOps", icon: brandIcon(siNginx) },
  // simple-icons retiró el logo de AWS por temas de marca: se usa uno genérico.
  { name: "AWS", category: "DevOps", icon: { kind: "generic", name: "Cloud" } },
  { name: "Vitest", category: "DevOps", icon: brandIcon(siVitest) },

  // Validación & Compliance
  {
    name: "CFR21 Part 11",
    category: "Validación & Compliance",
    icon: { kind: "generic", name: "ShieldCheck" },
  },
  {
    name: "GAMP 5",
    category: "Validación & Compliance",
    icon: { kind: "generic", name: "ClipboardCheck" },
  },

  // Metodologías
  {
    name: "SCRUM",
    category: "Metodologías",
    icon: { kind: "generic", name: "Users" },
  },
];
