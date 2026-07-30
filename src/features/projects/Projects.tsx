import { Container, Reveal, SectionTitle } from "@/components/ui";
import { projects } from "@/content";

import { ProjectGrid } from "./ProjectGrid";

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const academic = projects.filter(
    (project) => project.category === "academico",
  );

  return (
    <section id="proyectos" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Proyectos"
            title="Proyectos destacados"
            description="Una muestra de mi trabajo profesional actual, incluyendo este mismo portafolio."
          />
        </Reveal>
        <div className="mt-12">
          <ProjectGrid projects={featured} />
        </div>

        <details className="group border-border mt-14 border-t pt-8">
          <summary className="flex cursor-pointer list-none items-center justify-between text-left">
            <span className="text-foreground text-lg font-semibold">
              Proyectos académicos
            </span>
            <span
              aria-hidden="true"
              className="text-muted-foreground transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-8">
            <ProjectGrid projects={academic} />
          </div>
        </details>
      </Container>
    </section>
  );
}
