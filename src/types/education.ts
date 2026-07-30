export type EducationType = "titulo" | "diplomado" | "certificacion";

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  /** Omitido cuando la fecha exacta no está confirmada. */
  period?: string;
  type: EducationType;
  image?: {
    src: string;
    alt: string;
  };
}
