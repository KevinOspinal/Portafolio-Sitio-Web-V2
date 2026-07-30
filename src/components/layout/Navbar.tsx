"use client";

import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

import { Button, Container, ThemeToggle } from "@/components/ui";
import { navLinks, profile } from "@/content";
import { useScrollSpy } from "@/hooks";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useScrollSpy(navLinks.map((link) => link.sectionId));

  return (
    <header className="border-border bg-background/80 sticky top-0 z-50 border-b backdrop-blur-sm">
      <Container size="wide" className="flex h-16 items-center justify-between">
        <a
          href="#inicio"
          className="text-foreground shrink-0 text-sm font-semibold tracking-tight whitespace-nowrap"
        >
          Kevin Acevedo
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-4 md:flex lg:gap-6"
        >
          {navLinks.map((link) => (
            <a
              key={link.sectionId}
              href={`#${link.sectionId}`}
              aria-current={activeId === link.sectionId ? "page" : undefined}
              className={cn(
                "text-muted-foreground hover:text-foreground text-sm font-medium whitespace-nowrap transition-colors",
                activeId === link.sectionId && "text-accent hover:text-accent",
              )}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button
            href={profile.cvHref}
            download
            variant="outline"
            className="text-sm"
          >
            <Download className="size-4" aria-hidden="true" />
            Descargar CV
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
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
          aria-label="Navegación móvil"
          className="border-border bg-background border-t md:hidden"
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
            <Button
              href={profile.cvHref}
              download
              variant="outline"
              className="mt-2 text-sm"
            >
              <Download className="size-4" aria-hidden="true" />
              Descargar CV
            </Button>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
