"use client";

import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Badge, Reveal } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { EducationItem, UiStrings } from "@/types";

interface EducationGridProps {
  items: EducationItem[];
  strings: UiStrings["education"];
}

export function EducationGrid({ items, strings }: EducationGridProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const openItem = items.find((item) => item.id === openId) ?? null;

  useEffect(() => {
    if (!openId) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openId]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <Reveal
              delay={Math.min(index, 5) * 0.06}
              className="group border-border bg-card hover:border-border-strong flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1"
            >
              {item.image ? (
                <button
                  type="button"
                  onClick={() => setOpenId(item.id)}
                  className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
                  aria-label={`${strings.zoomLabel}: ${item.title}`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {/* Afordancia de zoom: sin esto no hay nada que indique que la
                      imagen se puede ampliar. */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <ZoomIn className="size-7 text-white" />
                  </span>
                </button>
              ) : null}
              {/* Sin imagen, el contenido se centra en la altura de la fila:
                  si no, queda pegado arriba con un hueco muerto debajo. */}
              <div
                className={cn(
                  "flex flex-1 flex-col gap-2 p-5",
                  item.image ? "justify-start" : "justify-center",
                )}
              >
                <Badge className="w-fit">{strings.types[item.type]}</Badge>
                <h3 className="text-foreground text-base font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.institution}
                </p>
                {item.period ? (
                  <p className="text-muted-foreground mt-1 font-mono text-xs">
                    {item.period}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {openItem?.image ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openItem.title}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6"
          onClick={() => setOpenId(null)}
        >
          <button
            type="button"
            onClick={() => setOpenId(null)}
            aria-label={strings.close}
            className="absolute top-6 right-6 inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          <div
            className="relative max-h-[85vh] w-full max-w-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={openItem.image.src}
              alt={openItem.image.alt}
              width={1200}
              height={900}
              className="h-auto w-full rounded-lg object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
