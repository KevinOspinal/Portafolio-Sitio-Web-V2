import type { Skill } from "@/types";

import { skills as spanishSkills } from "../es/skills";

/**
 * Casi todos los skills son nombres propios de tecnologías ("React", "Docker"),
 * idénticos en ambos idiomas. En vez de duplicar la lista — que se desincroniza
 * en cuanto se añade una tecnología nueva — se traducen solo los que sí cambian.
 * Las categorías se traducen aparte, en `ui.skills.categories`.
 */
const NAME_OVERRIDES: Record<string, string> = {
  Microservicios: "Microservices",
};

export const skills: Skill[] = spanishSkills.map((skill) => {
  const translated = NAME_OVERRIDES[skill.name];
  return translated ? { ...skill, name: translated } : skill;
});
