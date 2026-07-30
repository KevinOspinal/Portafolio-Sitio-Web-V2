import type {
  EducationItem,
  ExperienceItem,
  Locale,
  NavLink,
  Profile,
  Project,
  Skill,
  Testimonial,
  UiStrings,
} from "@/types";

import * as en from "./en";
import * as es from "./es";

export interface Content {
  profile: Profile;
  experience: ExperienceItem[];
  projects: Project[];
  skills: Skill[];
  education: EducationItem[];
  testimonials: Testimonial[];
  navLinks: NavLink[];
  ui: UiStrings;
}

/**
 * El tipo `Record<Locale, Content>` es lo que mantiene los idiomas sincronizados:
 * si se añade un campo a `Content` o un idioma nuevo a `Locale`, el proyecto deja
 * de compilar hasta traducirlo. No hay forma de olvidar una cadena en silencio.
 */
const dictionaries: Record<Locale, Content> = { es, en };

export function getContent(locale: Locale): Content {
  return dictionaries[locale];
}
