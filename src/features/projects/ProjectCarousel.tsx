"use client";

import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";
import type { ProjectScreenshot, UiStrings } from "@/types";

interface ProjectCarouselProps {
  title: string;
  screenshots: ProjectScreenshot[];
  strings: UiStrings["projects"]["gallery"];
  /** `sizes` de cada captura, según el ancho que ocupa la tarjeta. */
  sizes: string;
  className?: string;
  /** Clases del visor: la tarjeta ancha lo usa para llenar la altura de la fila. */
  viewportClassName?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

// Con mouse, las flechas aparecen al pasar por encima o al llegar con el teclado;
// en pantallas táctiles no hay hover, así que ahí se quedan siempre visibles.
// Todo va bajo `pointer-fine:` para que ninguna regla de fuera la pise por orden.
const REVEAL_ON_HOVER =
  "pointer-fine:opacity-0 pointer-fine:group-hover/carousel:opacity-100 pointer-fine:group-focus-within/carousel:opacity-100";

const ARROW =
  "absolute top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white shadow-lg backdrop-blur-sm transition-[opacity,background-color] duration-200 hover:bg-black/75";

/**
 * Carrusel de capturas montado sobre el scroll nativo con `scroll-snap`: el
 * deslizamiento táctil, la inercia y el trackpad los resuelve el navegador. El
 * JS solo sabe qué captura está a la vista y mueve el scroll desde los botones.
 *
 * Cada captura se abre en grande en un `<dialog>` nativo, que ya trae el foco
 * atrapado, el cierre con Escape y la devolución del foco al cerrar.
 */
export function ProjectCarousel({
  title,
  screenshots,
  strings,
  sizes,
  className,
  viewportClassName,
}: ProjectCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  // Una imagen `lazy` dentro de un scroll horizontal no "entra" al viewport hasta
  // que se desliza hasta ella, y aparecería en blanco a mitad del gesto. Por eso
  // se decide aquí qué capturas pedir: la visible y sus vecinas, con una de ventaja.
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));

  const total = screenshots.length;
  const current = screenshots[index];
  const hasMany = total > 1;
  const label = `${strings.label} ${title}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || total < 2) return;

    // Mientras la tarjeta está lejos solo se pide la portada; la segunda captura
    // se adelanta cuando se acerca, para que el primer deslizamiento ya la tenga.
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setLoaded((prev) => (prev.has(1) ? prev : new Set([...prev, 1])));
        observer.disconnect();
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [total]);

  function reveal(around: number) {
    setLoaded((prev) => {
      const wanted = [around - 1, around, around + 1].filter(
        (i) => i >= 0 && i < total && !prev.has(i),
      );
      return wanted.length === 0 ? prev : new Set([...prev, ...wanted]);
    });
  }

  function goTo(target: number) {
    const track = trackRef.current;
    if (!track) return;

    const clamped = Math.min(Math.max(target, 0), total - 1);
    // Con la vista ampliada abierta, el carrusel de fondo no se ve: animarlo solo
    // retrasaría el cambio de imagen.
    const instant = Boolean(reduceMotion || dialogRef.current?.open);

    reveal(clamped);
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: instant ? "instant" : "smooth",
    });
    // Animado, el índice lo actualiza el propio scroll al pasar cada captura; si
    // se fijara aquí, el contador saltaría al destino y volvería atrás.
    if (instant) setIndex(clamped);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    const next = Math.min(
      Math.max(Math.round(track.scrollLeft / track.clientWidth), 0),
      total - 1,
    );
    if (next !== index) {
      setIndex(next);
      reveal(next);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!hasMany) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  }

  const closeZoom = () => dialogRef.current?.close();

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription={strings.carousel}
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn("group/carousel flex flex-col", className)}
    >
      <div
        className={cn(
          "bg-surface relative aspect-video overflow-hidden",
          viewportClassName,
        )}
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex size-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain [&::-webkit-scrollbar]:hidden"
        >
          {screenshots.map((shot, i) => (
            <div
              key={shot.src}
              role="group"
              aria-roledescription={strings.slide}
              aria-label={`${i + 1} ${strings.of} ${total}`}
              className="relative size-full shrink-0 snap-start snap-always"
            >
              {/* Solo la captura a la vista entra en el orden de tabulación: si
                  no, recorrer la tarjeta con Tab obligaría a pasar por todas. */}
              <button
                type="button"
                tabIndex={i === index ? 0 : -1}
                onClick={() => dialogRef.current?.showModal()}
                className="absolute inset-0 cursor-zoom-in"
              >
                <span className="sr-only">{strings.zoom}: </span>
                {loaded.has(i) ? (
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes={sizes}
                    // Recorte desde arriba: ahí están el título de la pantalla
                    // y la barra de la app, que es lo que la identifica.
                    className="object-cover object-top"
                  />
                ) : null}
              </button>
            </div>
          ))}
        </div>

        {hasMany ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label={strings.previous}
              className={cn(
                ARROW,
                "left-3",
                index === 0 ? "invisible" : REVEAL_ON_HOVER,
              )}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === total - 1}
              aria-label={strings.next}
              className={cn(
                ARROW,
                "right-3",
                index === total - 1 ? "invisible" : REVEAL_ON_HOVER,
              )}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </>
        ) : null}

        {/* Afordancia de zoom: sin ella nada indica que la captura se amplía. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/carousel:opacity-100"
        >
          <Maximize2 className="size-3.5" />
        </span>
      </div>

      <div className="border-border/70 flex items-center gap-3 border-t px-4 py-2.5 sm:px-5">
        <span className="text-accent shrink-0 font-mono text-[11px] tabular-nums">
          {pad(index + 1)}/{pad(total)}
        </span>
        <p
          aria-live="polite"
          // `contain-inline-size`: sin él, el rótulo completo (en una sola
          // línea por `truncate`) cuenta como ancho mínimo del carrusel y
          // ensancha la tarjeta y la columna en pantallas angostas.
          className="text-muted-foreground min-w-0 flex-1 truncate text-xs contain-inline-size"
        >
          {current.caption}
        </p>
        {hasMany ? (
          // Fuera del orden de tabulación (ya están las flechas y el teclado),
          // pero con nombre: un lector de pantalla puede saltar a cualquiera.
          <div className="flex shrink-0 items-center">
            {screenshots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                tabIndex={-1}
                onClick={() => goTo(i)}
                aria-label={`${strings.goTo} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="group/dot flex h-5 items-center px-[3px]"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-300",
                    i === index
                      ? "bg-accent w-4"
                      : "bg-foreground/20 group-hover/dot:bg-foreground/45 w-1.5",
                  )}
                />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* `open:flex` y no `flex`: un `display` explícito pisaría el `display:
          none` con el que el navegador oculta el diálogo cerrado. */}
      <dialog
        ref={dialogRef}
        aria-label={label}
        onClick={(event) => {
          // El diálogo ocupa toda la pantalla: un click que llega a él mismo, y
          // no a la imagen o a un botón, es un click en el fondo.
          if (event.target === event.currentTarget) closeZoom();
        }}
        className="m-0 size-full max-h-none max-w-none bg-transparent p-4 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center sm:p-10"
      >
        <button
          type="button"
          onClick={closeZoom}
          aria-label={strings.close}
          className="absolute top-4 right-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:top-6 sm:right-6"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        <figure className="flex w-full max-w-6xl flex-col items-center gap-4">
          {/* Cerrado, el diálogo es `display: none` y la imagen `lazy` no se
              pide: solo se descarga cuando alguien la amplía. */}
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={1600}
            height={900}
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="h-auto max-h-[78dvh] w-auto max-w-full rounded-lg shadow-2xl ring-1 ring-white/10"
          />
          <figcaption className="flex items-center gap-3 text-center text-sm text-white/85">
            <span className="shrink-0 font-mono text-xs text-white/55 tabular-nums">
              {pad(index + 1)}/{pad(total)}
            </span>
            {current.caption}
          </figcaption>
        </figure>

        {hasMany ? (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label={strings.previous}
              className={cn(
                ARROW,
                "fixed left-3 size-11 sm:left-6",
                index === 0 && "invisible",
              )}
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === total - 1}
              aria-label={strings.next}
              className={cn(
                ARROW,
                "fixed right-3 size-11 sm:right-6",
                index === total - 1 && "invisible",
              )}
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
