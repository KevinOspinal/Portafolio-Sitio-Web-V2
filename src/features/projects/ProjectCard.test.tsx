import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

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

describe("ProjectCard", () => {
  it("renders title, description and stack badges", () => {
    render(<ProjectCard project={baseProject} schemaTag="esquema" />);

    expect(screen.getByText("Proyecto de prueba")).toBeInTheDocument();
    expect(screen.getByText("Descripción de prueba")).toBeInTheDocument();
    expect(screen.getByText("Next.js")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("renders a link for each project link with the right href", () => {
    render(<ProjectCard project={baseProject} schemaTag="esquema" />);

    const link = screen.getByRole("link", { name: "Código fuente" });
    expect(link).toHaveAttribute("href", "https://github.com/example/repo");
  });

  it("renders a generated visual instead of a broken image when there is none", () => {
    const { container } = render(
      <ProjectCard project={baseProject} schemaTag="esquema" />,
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
      />,
    );

    expect(screen.getByAltText("Captura de prueba")).toBeInTheDocument();
  });

  it("renders the role when present, and omits it otherwise", () => {
    const { rerender } = render(
      <ProjectCard
        project={{ ...baseProject, role: "Full Stack Developer" }}
        schemaTag="esquema"
      />,
    );
    expect(screen.getByText("Full Stack Developer")).toBeInTheDocument();

    rerender(<ProjectCard project={baseProject} schemaTag="esquema" />);
    expect(screen.queryByText("Full Stack Developer")).not.toBeInTheDocument();
  });
});
