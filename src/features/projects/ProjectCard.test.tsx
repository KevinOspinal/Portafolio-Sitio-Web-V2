import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ui } from "@/content/es/ui";
import type { Project } from "@/types";

import { ProjectCard } from "./ProjectCard";

const baseProject: Project = {
  id: "test-project",
  title: "Proyecto de prueba",
  description: "Descripción de prueba",
  stack: ["Next.js", "TypeScript"],
  links: [
    {
      label: "Código fuente",
      href: "https://github.com/example/repo",
      kind: "github",
    },
  ],
  featured: true,
  category: "profesional",
};

const galleryStrings = ui.projects.gallery;

describe("ProjectCard", () => {
  it("renders title, description and stack badges", () => {
    render(
      <ProjectCard
        project={baseProject}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    expect(screen.getByText("Proyecto de prueba")).toBeInTheDocument();
    expect(screen.getByText("Descripción de prueba")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("renders a link for each project link with the right href", () => {
    render(
      <ProjectCard
        project={baseProject}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    const link = screen.getByRole("link", { name: "Código fuente" });
    expect(link).toHaveAttribute("href", "https://github.com/example/repo");
  });

  it("shows the private-source note as plain text, even without links", () => {
    render(
      <ProjectCard
        project={{ ...baseProject, links: [], sourceNote: "Código privado" }}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    expect(screen.getByText("Código privado")).toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders a generated visual instead of a broken image when there is none", () => {
    const { container } = render(
      <ProjectCard
        project={baseProject}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    expect(
      container.querySelector('[data-project-visual="test-project"]'),
    ).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("renders the project image when provided", () => {
    render(
      <ProjectCard
        project={{
          ...baseProject,
          image: {
            src: "/images/projects/test.jpg",
            alt: "Captura de prueba",
          },
        }}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    expect(screen.getByAltText("Captura de prueba")).toBeInTheDocument();
  });

  it("renders the role when present, and omits it otherwise", () => {
    const { rerender } = render(
      <ProjectCard
        project={{ ...baseProject, role: "Full Stack Developer" }}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );
    expect(screen.getByText("Full Stack Developer")).toBeInTheDocument();

    rerender(
      <ProjectCard
        project={baseProject}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );
    expect(screen.queryByText("Full Stack Developer")).not.toBeInTheDocument();
  });

  it("renders a screenshot carousel instead of the single image when there are screenshots", () => {
    render(
      <ProjectCard
        project={{
          ...baseProject,
          image: { src: "/images/projects/test.jpg", alt: "Portada única" },
          screenshots: [
            {
              src: "/images/projects/test/uno.webp",
              alt: "Primera captura",
              caption: "Pantalla uno",
            },
            {
              src: "/images/projects/test/dos.webp",
              alt: "Segunda captura",
              caption: "Pantalla dos",
            },
          ],
        }}
        schemaTag="esquema"
        galleryStrings={galleryStrings}
      />,
    );

    expect(
      screen.getByRole("region", { name: "Capturas de Proyecto de prueba" }),
    ).toBeInTheDocument();
    expect(screen.getAllByAltText("Primera captura").length).toBeGreaterThan(0);
    expect(screen.queryByAltText("Portada única")).not.toBeInTheDocument();
  });
});
