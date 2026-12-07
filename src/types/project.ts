export type ProjectLinkKind = "github" | "demo" | "docs";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

export type ProjectCategory = "profesional" | "academico";

export interface ProjectImage {
  src: string;
  alt: string;
}

/** Una captura del carrusel: `caption` es el rótulo visible bajo la imagen. */
export interface ProjectScreenshot extends ProjectImage {
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role?: string;
  stack: string[];
  image?: ProjectImage;
  /**
   * Capturas reales que se recorren en carrusel, en orden; la primera hace de
   * portada. Si hay, tienen prioridad sobre `image`.
   */
  screenshots?: ProjectScreenshot[];
  links: ProjectLink[];
  /**
   * Nota que ocupa el lugar del enlace al código cuando el repositorio es
   * privado: sin ella, la ausencia del enlace parecería un descuido.
   */
  sourceNote?: string;
  featured: boolean;
  category: ProjectCategory;
  /**
   * Oculta el proyecto del sitio sin borrarlo del contenido. Pensado para
   * retirar algo temporalmente: se vuelve a publicar quitando esta línea.
   */
  hidden?: boolean;
}
