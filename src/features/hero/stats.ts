import { getContent } from "@/content";
import type { Locale } from "@/types";

export interface HeroStat {
  value: string;
  label: string;
}

/** Años completos transcurridos desde "YYYY-MM". */
function yearsSince(start: string): number {
  const [year, month] = start.split("-").map(Number);
  const from = new Date(year, (month ?? 1) - 1, 1);
  const months = (Date.now() - from.getTime()) / (1000 * 60 * 60 * 24 * 30.44);

  return Math.max(0, Math.floor(months / 12));
}

/**
 * Los datos que un reclutador busca en los primeros 5 segundos.
 * Se derivan del contenido, no se escriben a mano: no se desactualizan.
 */
export function getHeroStats(locale: Locale): HeroStat[] {
  const { experience, profile, projects, skills, ui } = getContent(locale);
  const companies = new Set(experience.map((item) => item.company));

  // Sin `careerStart` explícito, cae al primer rol registrado.
  const start =
    profile.careerStart ??
    [...experience.map((item) => item.startDate)].sort()[0];

  return [
    { value: `${start ? yearsSince(start) : 0}+`, label: ui.hero.statYears },
    { value: String(companies.size), label: ui.hero.statCompanies },
    {
      value: String(projects.filter((project) => !project.hidden).length),
      label: ui.hero.statProjects,
    },
    { value: String(skills.length), label: ui.hero.statTechnologies },
  ];
}
