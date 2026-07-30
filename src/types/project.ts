export type ProjectLinkKind = "github" | "demo" | "docs";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

export type ProjectCategory = "profesional" | "academico";

export interface Project {
  id: string;
  title: string;
  description: string;
  role?: string;
  stack: string[];
  image?: {
    src: string;
    alt: string;
  };
  links: ProjectLink[];
  featured: boolean;
  category: ProjectCategory;
  /**
   * Oculta el proyecto del sitio sin borrarlo del contenido. Pensado para
   * retirar algo temporalmente: se vuelve a publicar quitando esta línea.
   */
  hidden?: boolean;
}
