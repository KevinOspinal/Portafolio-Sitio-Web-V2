"use client";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/**
 * Sin useState a propósito. Leer document.documentElement durante el render
 * (incluida la pasada de hidratación) provocaba un hydration mismatch real:
 * el script anti-flash de app/layout.tsx (ver DECISIONS.md, ADR-0004) ya
 * había mutado la clase "dark" antes de que React hidrate cuando el sistema
 * prefiere modo oscuro, mientras el HTML del servidor siempre asume "light".
 * Al mantener el toggle puramente imperativo (solo se ejecuta en el click),
 * nunca participa en el diffing de hidratación.
 */
export function useTheme() {
  function toggleTheme(): Theme {
    const isDark = document.documentElement.classList.contains("dark");
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem(STORAGE_KEY, next);
    return next;
  }

  return { toggleTheme };
}
