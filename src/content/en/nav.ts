import type { NavLink } from "@/types";

// Los `sectionId` son los mismos en ambos idiomas a propósito: así el ancla
// actual (#proyectos) se conserva al cambiar de idioma.
export const navLinks: NavLink[] = [
  { sectionId: "inicio", label: "Home" },
  { sectionId: "sobre-mi", label: "About" },
  { sectionId: "experiencia", label: "Experience" },
  { sectionId: "proyectos", label: "Projects" },
  { sectionId: "skills", label: "Skills" },
  { sectionId: "educacion", label: "Education" },
  { sectionId: "testimonios", label: "Testimonials" },
  { sectionId: "contacto", label: "Contact" },
];
