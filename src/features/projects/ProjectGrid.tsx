import { Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Project, UiStrings } from "@/types";

import { ProjectCard } from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
  /** Etiqueta del visual generado ("esquema" / "schematic"). */
  schemaTag: string;
  galleryStrings: UiStrings["projects"]["gallery"];
  /** Da el ancho completo al primer proyecto para crear jerarquía en la grilla. */
  emphasizeFirst?: boolean;
}

export function ProjectGrid({
  projects,
  schemaTag,
  galleryStrings,
  emphasizeFirst = false,
}: ProjectGridProps) {
  const hasLead = emphasizeFirst && projects.length > 0;
  // En dos columnas, un número impar de tarjetas normales deja una sola suelta
  // en la última fila. Ensanchar también la última cierra la grilla, y la regla
  // se ajusta sola a medida que se añaden proyectos.
  const widenLast = (projects.length - (hasLead ? 1 : 0)) % 2 === 1;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {projects.map((project, index) => {
        const isWide =
          (hasLead && index === 0) ||
          (widenLast && index === projects.length - 1);

        return (
          <Reveal
            key={project.id}
            delay={Math.min(index, 4) * 0.08}
            y={24}
            scale={0.98}
            className={cn("h-full", isWide && "sm:col-span-2")}
          >
            <ProjectCard
              project={project}
              schemaTag={schemaTag}
              galleryStrings={galleryStrings}
              layout={isWide ? "wide" : "default"}
            />
          </Reveal>
        );
      })}
    </div>
  );
}
