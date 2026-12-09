import type { EducationType } from "./education";
import type { SkillCategory } from "./skill";

export const LOCALES = ["es", "en"] as const;

export type Locale = (typeof LOCALES)[number];

/** El español vive en `/`; el inglés en `/en`. */
export const DEFAULT_LOCALE: Locale = "es";

/** Texto de la interfaz que no proviene del CV: títulos, botones y etiquetas. */
export interface UiStrings {
  localeName: string;
  htmlLang: string;
  nav: {
    label: string;
    mobileLabel: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    languageLabel: string;
  };
  hero: {
    viewProjects: string;
    downloadCv: string;
    statYears: string;
    statCompanies: string;
    statProjects: string;
    statTechnologies: string;
  };
  about: { eyebrow: string; title: string; focusTitle: string };
  experience: { eyebrow: string; title: string; current: string };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    academicTitle: string;
    schemaTag: string;
    gallery: {
      /** `aria-roledescription` del carrusel ("carrusel"). */
      carousel: string;
      /** `aria-roledescription` de cada diapositiva ("captura"). */
      slide: string;
      /** Prefijo del nombre accesible: "Capturas de" + título. */
      label: string;
      /** Separador de la posición: "3 de 7". */
      of: string;
      previous: string;
      next: string;
      goTo: string;
      zoom: string;
      close: string;
    };
  };
  skills: {
    eyebrow: string;
    title: string;
    categories: Record<SkillCategory, string>;
  };
  education: {
    eyebrow: string;
    title: string;
    types: Record<EducationType, string>;
    zoomLabel: string;
    close: string;
  };
  testimonials: { eyebrow: string; title: string; description: string };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    sendEmail: string;
    copyEmail: string;
    copied: string;
  };
  footer: { tagline: string; rights: string };
}
