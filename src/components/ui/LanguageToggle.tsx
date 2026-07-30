"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

import { localeHref } from "@/lib";
import { cn } from "@/lib/cn";
import { LOCALES, type Locale } from "@/types";

interface LanguageToggleProps {
  locale: Locale;
  label: string;
  className?: string;
}

export function LanguageToggle({
  locale,
  label,
  className,
}: LanguageToggleProps) {
  const router = useRouter();

  function handleClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    // Respeta ctrl/cmd+click y click central: abrir en otra pestaña debe seguir
    // funcionando como en cualquier enlace.
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    // `scroll: false` es lo que hace que el cambio se sienta instantáneo: las dos
    // páginas tienen la misma estructura, así que conservar el scroll deja al
    // visitante exactamente en la sección que estaba leyendo, ya traducida.
    router.push(`${localeHref(target)}${window.location.hash}`, {
      scroll: false,
    });
  }

  return (
    // Cada idioma es una página prerenderizada distinta (`/` y `/en`), así que
    // son enlaces reales: indexables, compartibles y con prefetch. El click lo
    // intercepta para no perder la posición de lectura.
    <nav
      aria-label={label}
      className={cn(
        "border-border inline-flex items-center rounded-full border p-0.5",
        className,
      )}
    >
      {LOCALES.map((option) => {
        const isActive = option === locale;
        return (
          <Link
            key={option}
            href={localeHref(option)}
            hrefLang={option}
            aria-current={isActive ? "true" : undefined}
            onClick={(event) => handleClick(event, option)}
            className={cn(
              "rounded-full px-2.5 py-1 font-mono text-xs uppercase transition-colors",
              isActive
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option}
          </Link>
        );
      })}
    </nav>
  );
}
