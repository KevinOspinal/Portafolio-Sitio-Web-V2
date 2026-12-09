export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

/** Una línea de trabajo, con la evidencia que la respalda en el texto. */
export interface FocusArea {
  icon: "Store" | "Factory" | "ShieldCheck" | "FlaskConical";
  title: string;
  text: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  /** Un string por párrafo, para la sección "Sobre mí". */
  summary: string[];
  /** Tarjetas "Lo que hago", bajo el texto de "Sobre mí". */
  focus: FocusArea[];
  location: string;
  /**
   * Estado laboral que se muestra en el hero. Omitir el campo oculta el
   * indicador completo, sin tocar el componente.
   */
  availability?: string;
  /**
   * Inicio de la trayectoria que cuenta el stat "años de experiencia", en
   * formato "YYYY-MM". Es explícito y no derivado del primer rol de
   * `experience` porque el criterio de qué cuenta como inicio de carrera lo
   * decide su dueño, no el código. Se sigue calculando contra la fecha actual,
   * así que el número sube solo.
   */
  careerStart?: string;
  photo: {
    src: string;
    alt: string;
  };
  cvHref: string;
  email: string;
  socialLinks: SocialLink[];
}
