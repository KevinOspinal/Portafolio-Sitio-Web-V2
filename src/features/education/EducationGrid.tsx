"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Badge, Reveal } from "@/components/ui";
import type { EducationItem } from "@/types";

const TYPE_LABEL: Record<EducationItem["type"], string> = {
  titulo: "Título",
  diplomado: "Diplomado",
  certificacion: "Certificación",
};

interface EducationGridProps {
  items: EducationItem[];
}

export function EducationGrid({ items }: EducationGridProps) {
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
              className="border-border bg-card flex h-full flex-col overflow-hidden rounded-2xl border"
            >
              {item.image ? (
                <button
                  type="button"
                  onClick={() => setOpenId(item.id)}
                  className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden"
                  aria-label={`Ampliar certificado: ${item.title}`}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform hover:scale-105"
                  />
                </button>
              ) : null}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Badge className="w-fit">{TYPE_LABEL[item.type]}</Badge>
                <h3 className="text-foreground text-base font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.institution}
                </p>
                {item.period ? (
                  <p className="text-muted-foreground text-xs">{item.period}</p>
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
            aria-label="Cerrar"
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
