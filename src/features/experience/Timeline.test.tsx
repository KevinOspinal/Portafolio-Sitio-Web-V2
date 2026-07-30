import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { ExperienceItem } from "@/types";

import { Timeline } from "./Timeline";

const items: ExperienceItem[] = [
  {
    id: "one",
    company: "Empresa Uno",
    role: "Full Stack Developer",
    location: "Colombia",
    startDate: "2024-01",
    endDate: "2024-06",
    summary: "Resumen uno",
    highlights: ["Logro uno"],
    stack: ["Node.js"],
  },
  {
    id: "two",
    company: "Empresa Dos",
    role: "Frontend Developer",
    location: "Colombia",
    startDate: "2023-01",
    endDate: null,
    summary: "Resumen dos",
    highlights: [],
    stack: [],
  },
];

describe("Timeline", () => {
  it("renders one entry per experience item", () => {
    render(<Timeline items={items} locale="es" currentLabel="actual" />);

    expect(
      screen.getByText("Full Stack Developer · Empresa Uno"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Frontend Developer · Empresa Dos"),
    ).toBeInTheDocument();
  });

  it("formats the date range, using Presente for an ongoing role", () => {
    render(<Timeline items={items} locale="es" currentLabel="actual" />);

    expect(screen.getByText("ene 2024 — jun 2024")).toBeInTheDocument();
    expect(screen.getByText("ene 2023 — Presente")).toBeInTheDocument();
  });

  it("only renders highlights and stack badges when present", () => {
    render(<Timeline items={items} locale="es" currentLabel="actual" />);

    expect(screen.getByText("Logro uno")).toBeInTheDocument();
    expect(screen.getByText("Node.js")).toBeInTheDocument();
    expect(screen.getByText("Resumen dos")).toBeInTheDocument();
  });
});
