"use client";

import { useEffect } from "react";

interface HtmlLangProps {
  lang: string;
}

/**
 * Sincroniza `<html lang>` con el idioma de la página.
 *
 * Con `output: "export"` sólo existe un root layout, y el root layout es quien
 * renderiza `<html>`: no hay forma de emitir un `lang` distinto por ruta sin
 * mover todo el sitio a un segmento `/[locale]` (lo que obligaría a que el
 * español dejara de vivir en `/`). Ajustarlo en el cliente mantiene correcto
 * el idioma anunciado a lectores de pantalla, que leen el DOM vivo.
 * Ver DECISIONS.md, ADR-0007.
 */
export function HtmlLang({ lang }: HtmlLangProps) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}
