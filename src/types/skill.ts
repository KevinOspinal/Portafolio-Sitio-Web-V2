export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Bases de datos"
  | "DevOps"
  | "Testing & calidad"
  | "Validación & Compliance"
  | "Metodologías";

/** Subconjunto de los datos que expone simple-icons para un logo de marca. */
export interface BrandIconData {
  kind: "brand";
  title: string;
  hex: string;
  path: string;
}

/**
 * Icono genérico (lucide-react) para skills sin logo de marca: compliance,
 * metodologías y marcas que simple-icons retiró (AWS).
 */
export interface GenericIconData {
  kind: "generic";
  name:
    | "ShieldCheck"
    | "ClipboardCheck"
    | "Users"
    | "GitBranch"
    | "Boxes"
    | "Cloud"
    | "Database"
    | "MonitorCheck";
}

export type SkillIcon = BrandIconData | GenericIconData;

export interface Skill {
  name: string;
  category: SkillCategory;
  icon: SkillIcon;
}
