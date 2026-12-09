"use client";

import { motion, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Container, LanguageToggle, ThemeToggle } from "@/components/ui";
import { getContent } from "@/content";
import { useScrollSpy } from "@/hooks";
import { cn } from "@/lib/cn";
import type { Locale } from "@/types";

interface NavbarProps {
  locale: Locale;
}

export function Navbar({ locale }: NavbarProps) {
  const { navLinks, ui } = getContent(locale);
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useScrollSpy(navLinks.map((link) => link.sectionId));
  const { scrollYProgress } = useScroll();

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur-md">
      <Container size="wide" className="flex h-16 items-center justify-between">
        <a
          href="#inicio"
          className="text-foreground group shrink-0 text-sm font-semibold tracking-tight whitespace-nowrap"
        >
          <span className="text-accent font-mono">{"<"}</span>
          Kevin Acevedo
          <span className="text-accent font-mono">{" />"}</span>
        </a>

        <nav
          aria-label={ui.nav.label}
          // Un único breakpoint (lg) para enlaces y controles: con el selector
          // de idioma añadido, a 768px ya no cabían las ocho secciones.
          className="hidden items-center gap-4 lg:flex lg:gap-5"
        >
          {navLinks.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              aria-current={activeId === link.sectionId ? "page" : undefined}
              className={cn(
                "text-muted-foreground hover:text-foreground relative py-1 text-sm font-medium whitespace-nowrap transition-colors",
                activeId === link.sectionId && "text-accent hover:text-accent",
              )}
            >
              {link.label}
              {activeId === link.sectionId ? (
                // layoutId hace que el subrayado se deslice entre secciones
                // en vez de aparecer y desaparecer.
                <motion.span
                  layoutId="nav-active"
                  aria-hidden="true"
                  className="bg-accent absolute -bottom-0.5 left-0 h-px w-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
            </a>
          ))}
        </nav>

        {/* El CV vive solo en el hero: repetirlo aquí duplicaba el mismo botón
            a dos dedos de distancia sin añadir nada. */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle locale={locale} label={ui.nav.languageLabel} />
          <ThemeToggle label={ui.nav.toggleTheme} />
        </div>

        {/* Separación más corta bajo 360 px: con `gap-2`, logo e íconos
            sumaban 3 px más que una pantalla de 320 px. */}
        <div className="flex items-center gap-1 min-[22.5rem]:gap-2 lg:hidden">
          <LanguageToggle locale={locale} label={ui.nav.languageLabel} />
          <ThemeToggle label={ui.nav.toggleTheme} />
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? ui.nav.closeMenu : ui.nav.openMenu}
            className="border-border text-foreground inline-flex size-10 items-center justify-center rounded-full border"
          >
            {isOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {isOpen ? (
        <nav
          aria-label={ui.nav.mobileLabel}
          className="border-border bg-background border-t lg:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={() => setIsOpen(false)}
                aria-current={activeId === link.sectionId ? "page" : undefined}
                className={cn(
                  "text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  activeId === link.sectionId && "text-accent",
                )}
              >
                {link.label}
              </a>
            ))}
          </Container>
        </nav>
      ) : null}

      {/* Progreso de lectura. Es la única pieza de la interfaz que reacciona
          continuamente al scroll: da sensación de sitio "vivo" sin distraer. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="bg-accent absolute inset-x-0 -bottom-px h-0.5 origin-left"
      />
    </header>
  );
}
