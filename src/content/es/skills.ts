import {
  siAngular,
  siApacheecharts,
  siBootstrap,
  siChartdotjs,
  siCss,
  siDirectus,
  siDocker,
  siDotnet,
  siDrizzle,
  siEslint,
  siFigma,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siGsap,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLinux,
  siMariadb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siNuxt,
  siOpenjdk,
  siPandas,
  siPinia,
  siPnpm,
  siPostgresql,
  siPrettier,
  siPrisma,
  siPwa,
  siPython,
  siReact,
  siReacthookform,
  siReactquery,
  siReactrouter,
  siRedis,
  siSocketdotio,
  siSqlalchemy,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siTestinglibrary,
  siTurborepo,
  siTypescript,
  siVercel,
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
    // La misma librería en sus dos versiones: React Query y Vue Query.
    name: "TanStack Query",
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
  { name: "Angular", category: "Frontend", icon: brandIcon(siAngular) },
  { name: "Vite", category: "Frontend", icon: brandIcon(siVite) },
  { name: "PWA", category: "Frontend", icon: brandIcon(siPwa) },
  { name: "HTML5", category: "Frontend", icon: brandIcon(siHtml5) },
  { name: "CSS3", category: "Frontend", icon: brandIcon(siCss) },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: brandIcon(siTailwindcss),
  },
  { name: "Bootstrap", category: "Frontend", icon: brandIcon(siBootstrap) },
  { name: "Chart.js", category: "Frontend", icon: brandIcon(siChartdotjs) },
  {
    name: "Apache ECharts",
    category: "Frontend",
    icon: brandIcon(siApacheecharts),
  },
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
  { name: "NestJS", category: "Backend", icon: brandIcon(siNestjs) },
  { name: "Python (Flask)", category: "Backend", icon: brandIcon(siPython) },
  {
    name: "Java (JSP/Servlets)",
    category: "Backend",
    icon: brandIcon(siOpenjdk),
  },
  { name: "C# / .NET", category: "Backend", icon: brandIcon(siDotnet) },
  { name: "Socket.IO", category: "Backend", icon: brandIcon(siSocketdotio) },
  { name: "Prisma", category: "Backend", icon: brandIcon(siPrisma) },
  { name: "Drizzle ORM", category: "Backend", icon: brandIcon(siDrizzle) },
  { name: "SQLAlchemy", category: "Backend", icon: brandIcon(siSqlalchemy) },
  { name: "pandas", category: "Backend", icon: brandIcon(siPandas) },
  { name: "Zod", category: "Backend", icon: brandIcon(siZod) },
  { name: "JWT", category: "Backend", icon: brandIcon(siJsonwebtokens) },
  {
    name: "Swagger / OpenAPI",
    category: "Backend",
    icon: brandIcon(siSwagger),
  },
  { name: "Directus", category: "Backend", icon: brandIcon(siDirectus) },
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
  {
    name: "IndexedDB (Dexie)",
    category: "Bases de datos",
    icon: { kind: "generic", name: "Database" },
  },

  // DevOps
  { name: "Docker", category: "DevOps", icon: brandIcon(siDocker) },
  { name: "Git", category: "DevOps", icon: brandIcon(siGit) },
  { name: "GitHub", category: "DevOps", icon: brandIcon(siGithub) },
  {
    name: "GitHub Actions",
    category: "DevOps",
    icon: brandIcon(siGithubactions),
  },
  { name: "Linux", category: "DevOps", icon: brandIcon(siLinux) },
  { name: "Nginx", category: "DevOps", icon: brandIcon(siNginx) },
  // simple-icons retiró el logo de AWS por temas de marca: se usa uno genérico.
  { name: "AWS", category: "DevOps", icon: { kind: "generic", name: "Cloud" } },
  { name: "Vercel", category: "DevOps", icon: brandIcon(siVercel) },
  { name: "Turborepo", category: "DevOps", icon: brandIcon(siTurborepo) },
  { name: "pnpm", category: "DevOps", icon: brandIcon(siPnpm) },

  // Testing & calidad
  { name: "Vitest", category: "Testing & calidad", icon: brandIcon(siVitest) },
  // simple-icons retiró el logo de Playwright: se usa uno genérico.
  {
    name: "Playwright",
    category: "Testing & calidad",
    icon: { kind: "generic", name: "MonitorCheck" },
  },
  {
    name: "Testing Library",
    category: "Testing & calidad",
    icon: brandIcon(siTestinglibrary),
  },
  { name: "ESLint", category: "Testing & calidad", icon: brandIcon(siEslint) },
  {
    name: "Prettier",
    category: "Testing & calidad",
    icon: brandIcon(siPrettier),
  },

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
