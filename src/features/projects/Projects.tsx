import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { ProjectGrid } from "./ProjectGrid";

interface ProjectsProps {
  locale: Locale;
}

export function Projects({ locale }: ProjectsProps) {
  const { projects, ui } = getContent(locale);
  // `hidden` se aplica una sola vez, aquí: cualquier lista que salga de este
  // punto ya está filtrada, así que no hay forma de publicar por descuido algo
  // que se retiró.
  const visible = projects.filter((project) => !project.hidden);
  const featured = visible.filter((project) => project.featured);
  const academic = visible.filter(
    (project) => project.category === "academico",
  );

  return (
    <Section id="proyectos" tone="surface" size="wide" grid>
      <Reveal>
        <SectionTitle
          index={3}
          eyebrow={ui.projects.eyebrow}
          title={ui.projects.title}
          description={ui.projects.description}
        />
      </Reveal>
      <div className="mt-14">
        <ProjectGrid
          projects={featured}
          schemaTag={ui.projects.schemaTag}
          galleryStrings={ui.projects.gallery}
          emphasizeFirst
        />
      </div>

      {/* Abierto por defecto: colapsado, estos proyectos —que sí tienen captura y
          repo— quedaban escondidos tras un "+" que nadie asocia con "hay más
          trabajo aquí". Se mantiene plegable para quien quiera despejar la vista. */}
      <details open className="group border-border mt-16 border-t pt-8">
        <summary className="hover:text-accent flex cursor-pointer list-none items-center justify-between gap-4 text-left transition-colors">
          <span className="text-foreground group-hover:text-accent text-lg font-semibold transition-colors">
            {ui.projects.academicTitle}
            <span className="text-muted-foreground ml-3 font-mono text-xs font-normal">
              {String(academic.length).padStart(2, "0")}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="border-border text-muted-foreground group-hover:border-accent group-hover:text-accent inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-all duration-300 group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="mt-8">
          <ProjectGrid
            projects={academic}
            schemaTag={ui.projects.schemaTag}
            galleryStrings={ui.projects.gallery}
          />
        </div>
      </details>
    </Section>
  );
}
