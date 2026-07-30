import {
  siCss,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinux,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siOpenjdk,
  siPostgresql,
  siPython,
  siReact,
  siReactquery,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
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
  { name: "React", category: "Frontend", icon: brandIcon(siReact) },
  { name: "Next.js", category: "Frontend", icon: brandIcon(siNextdotjs) },
  {
    name: "React Query",
    category: "Frontend",
    icon: brandIcon(siReactquery),
  },
  { name: "HTML5", category: "Frontend", icon: brandIcon(siHtml5) },
  { name: "CSS3", category: "Frontend", icon: brandIcon(siCss) },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: brandIcon(siTailwindcss),
  },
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

  // DevOps
  { name: "Docker", category: "DevOps", icon: brandIcon(siDocker) },
  { name: "Git", category: "DevOps", icon: brandIcon(siGit) },
  { name: "GitHub", category: "DevOps", icon: brandIcon(siGithub) },
  { name: "Linux", category: "DevOps", icon: brandIcon(siLinux) },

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
