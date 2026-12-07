import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ui } from "@/content/es/ui";
import type { ProjectScreenshot } from "@/types";

import { ProjectCarousel } from "./ProjectCarousel";

const strings = ui.projects.gallery;

const screenshots: ProjectScreenshot[] = [
  { src: "/s/uno.webp", alt: "Captura uno", caption: "Pantalla uno" },
  { src: "/s/dos.webp", alt: "Captura dos", caption: "Pantalla dos" },
  { src: "/s/tres.webp", alt: "Captura tres", caption: "Pantalla tres" },
];

function renderCarousel(shots = screenshots) {
  return render(
    <ProjectCarousel
      title="Zenda"
      screenshots={shots}
      strings={strings}
      sizes="100vw"
    />,
  );
}

/**
 * La franja bajo el visor (posición, rótulo y puntos). La vista ampliada repite
 * la posición y el rótulo, así que las consultas de texto se acotan aquí.
 */
function getStrip() {
  return screen.getByText(
    (_, element) => element?.getAttribute("aria-live") === "polite",
  ).parentElement as HTMLElement;
}

/** El contenedor con scroll: el padre de las diapositivas. */
function getTrack() {
  return screen.getAllByRole("group")[0].parentElement as HTMLElement;
}

/** jsdom no hace layout: se le da al carril un ancho y una posición de scroll. */
function layoutTrack(track: HTMLElement, width: number) {
  Object.defineProperty(track, "clientWidth", {
    configurable: true,
    value: width,
  });
  let left = 0;
  Object.defineProperty(track, "scrollLeft", {
    configurable: true,
    get: () => left,
    set: (value: number) => {
      left = value;
    },
  });
}

describe("ProjectCarousel", () => {
  const scrollTo = vi.fn();

  beforeEach(() => {
    // jsdom no implementa `Element.scrollTo`.
    HTMLElement.prototype.scrollTo = scrollTo;
  });

  afterEach(() => {
    scrollTo.mockReset();
  });

  it("starts on the first screenshot with its caption and position", () => {
    renderCarousel();

    expect(
      screen.getByRole("region", { name: "Capturas de Zenda" }),
    ).toBeInTheDocument();
    expect(within(getStrip()).getByText("01/03")).toBeInTheDocument();
    expect(within(getStrip()).getByText("Pantalla uno")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: strings.previous }),
    ).toBeDisabled();
    expect(screen.getByRole("button", { name: strings.next })).toBeEnabled();
  });

  it("only requests the first screenshot until the carousel is used", () => {
    renderCarousel();

    // El visor y la vista ampliada (cerrada) muestran la misma primera captura.
    expect(screen.getAllByAltText("Captura uno").length).toBeGreaterThan(0);
    expect(screen.queryByAltText("Captura dos")).not.toBeInTheDocument();
    expect(screen.queryByAltText("Captura tres")).not.toBeInTheDocument();
  });

  it("scrolls one screenshot forward with the next button", () => {
    renderCarousel();
    layoutTrack(getTrack(), 600);

    fireEvent.click(screen.getByRole("button", { name: strings.next }));

    expect(scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ left: 600 }),
    );
  });

  it("moves with the arrow keys", () => {
    renderCarousel();
    layoutTrack(getTrack(), 600);

    fireEvent.keyDown(screen.getByRole("region"), { key: "ArrowRight" });

    expect(scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ left: 600 }),
    );
  });

  it("follows the scroll position and loads the neighbours of the visible screenshot", () => {
    renderCarousel();
    const track = getTrack();
    layoutTrack(track, 600);

    track.scrollLeft = 600;
    fireEvent.scroll(track);

    expect(within(getStrip()).getByText("02/03")).toBeInTheDocument();
    expect(within(getStrip()).getByText("Pantalla dos")).toBeInTheDocument();
    expect(screen.getAllByAltText("Captura dos").length).toBeGreaterThan(0);
    expect(screen.getByAltText("Captura tres")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: `${strings.goTo} 2` }),
    ).toHaveAttribute("aria-current", "true");
  });

  it("jumps straight to a screenshot from its dot", () => {
    renderCarousel();
    layoutTrack(getTrack(), 600);

    fireEvent.click(screen.getByRole("button", { name: `${strings.goTo} 3` }));

    expect(scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ left: 1200 }),
    );
  });

  it("hides the navigation when there is a single screenshot", () => {
    renderCarousel([screenshots[0]]);

    expect(
      screen.queryByRole("button", { name: strings.next }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: `${strings.goTo} 1` }),
    ).not.toBeInTheDocument();
    expect(within(getStrip()).getByText("01/01")).toBeInTheDocument();
  });
});
