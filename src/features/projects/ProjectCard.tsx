import { ExternalLink, FileText, Lock } from "lucide-react";
import Image from "next/image";
import { siGithub } from "simple-icons";

import { Badge, BrandIcon } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Project, ProjectLink, UiStrings } from "@/types";

import { ProjectCarousel } from "./ProjectCarousel";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  /** Etiqueta del visual generado ("esquema" / "schematic"). */
  schemaTag: string;
  /** Textos del carrusel, para los proyectos con capturas. */
  galleryStrings: UiStrings["projects"]["gallery"];
  /**
   * "wide" ocupa dos columnas y coloca la portada al lado del texto. Se reserva
   * para el proyecto principal: sin un elemento dominante, la grilla se lee
   * como una lista plana donde nada destaca.
   */
  layout?: "default" | "wide";
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "github") {
    return (
      <BrandIcon
        icon={{
          kind: "brand",
          title: siGithub.title,
          hex: siGithub.hex,
          path: siGithub.path,
        }}
        className="size-3.5"
      />
    );
  }
  if (kind === "demo") {
    return <ExternalLink className="size-3.5" aria-hidden="true" />;
  }
  return <FileText className="size-3.5" aria-hidden="true" />;
}

export function ProjectCard({
  project,
  schemaTag,
  galleryStrings,
  layout = "default",
}: ProjectCardProps) {
  const isWide = layout === "wide";
  const sizes = isWide
    ? "(min-width: 640px) 46vw, 100vw"
    : "(min-width: 768px) 50vw, 100vw";

  return (
    <article
      className={cn(
        "group border-border bg-card hover:border-border-strong flex h-full overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/40",
        isWide ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      <div className={cn(isWide && "sm:w-[46%] sm:shrink-0")}>
        {project.screenshots?.length ? (
          <ProjectCarousel
            title={project.title}
            screenshots={project.screenshots}
            strings={galleryStrings}
            sizes={sizes}
            className={cn(isWide && "sm:h-full")}
            viewportClassName={cn(
              isWide && "sm:aspect-auto sm:min-h-0 sm:flex-1",
            )}
          />
        ) : project.image ? (
          <div
            className={cn(
              "relative aspect-video overflow-hidden",
              // `aspect-auto` es obligatorio junto a `h-full`: con la altura ya
              // definida por la fila, `aspect-video` recalcularía el ancho a
              // partir de ella y la portada se desbordaría sobre el texto.
              isWide && "sm:aspect-auto sm:h-full",
            )}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <ProjectVisual
            projectId={project.id}
            schemaTag={schemaTag}
            className={cn(isWide && "sm:aspect-auto sm:h-full")}
          />
        )}
      </div>

      <div
        className={cn(
          // `min-w-0` evita que un badge o una palabra larga estiren la columna
          // por encima de su espacio: por defecto un ítem flex no baja de su
          // contenido mínimo y termina desbordando la tarjeta.
          "border-border/70 flex min-w-0 flex-1 flex-col gap-4 border-t p-6",
          isWide && "sm:border-t-0 sm:border-l sm:p-7",
        )}
      >
        <div>
          <h3
            className={cn(
              "text-foreground font-semibold tracking-tight",
              isWide ? "text-xl sm:text-2xl" : "text-lg",
            )}
          >
            {project.title}
          </h3>
          {project.role ? (
            <p className="text-accent mt-1.5 font-mono text-xs">
              {project.role}
            </p>
          ) : null}
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {project.links.length > 0 || project.sourceNote ? (
          // Con etiqueta visible, no solo el ícono: un reclutador no debería
          // tener que adivinar (ni hacer hover) para saber a dónde lleva cada enlace.
          <div className="border-border/70 flex flex-wrap items-center gap-2 border-t pt-4">
            {project.links.map((link) => {
              const isExternal = /^https?:\/\//.test(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="border-border text-muted-foreground hover:border-accent hover:text-accent hover:bg-accent-soft inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                  {...(isExternal
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <LinkIcon kind={link.kind} />
                  {link.label}
                </a>
              );
            })}
            {project.sourceNote ? (
              // Sin borde de píldora, a propósito: no es un enlace y no debe
              // parecer que se puede pulsar.
              <p className="text-muted-foreground inline-flex items-center gap-1.5 px-1 py-1.5 text-xs">
                <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                {project.sourceNote}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
