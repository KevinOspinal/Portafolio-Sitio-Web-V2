import { ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import { siGithub } from "simple-icons";

import { Badge, BrandIcon, IconLink } from "@/components/ui";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group border-border bg-card flex h-full flex-col overflow-hidden rounded-2xl border transition-shadow hover:shadow-lg">
      {project.image ? (
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="bg-muted text-muted-foreground flex aspect-video items-center justify-center px-6 text-center text-sm">
          Proyecto interno · sin captura pública
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-foreground text-lg font-semibold">
          {project.title}
        </h3>
        {project.role ? (
          <p className="text-accent -mt-2 text-sm font-medium">
            {project.role}
          </p>
        ) : null}
        <p className="text-muted-foreground text-sm">{project.description}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {project.links.length > 0 ? (
          <div className="flex items-center gap-2 pt-2">
            {project.links.map((link) => (
              <IconLink key={link.href} href={link.href} label={link.label}>
                {link.kind === "github" ? (
                  <BrandIcon
                    icon={{
                      kind: "brand",
                      title: siGithub.title,
                      hex: siGithub.hex,
                      path: siGithub.path,
                    }}
                    className="size-4"
                  />
                ) : link.kind === "demo" ? (
                  <ExternalLink className="size-4" aria-hidden="true" />
                ) : (
                  <FileText className="size-4" aria-hidden="true" />
                )}
              </IconLink>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
