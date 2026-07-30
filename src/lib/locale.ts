import { DEFAULT_LOCALE, type Locale } from "@/types";

/**
 * El idioma por defecto vive en la raíz para no romper los enlaces ya
 * compartidos del portafolio; el resto cuelga de su propio prefijo.
 */
export function localeHref(locale: Locale, hash = ""): string {
  const base = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  return `${base}${hash}`;
}

/** Deduce el idioma a partir del pathname (`/en`, `/en/` → "en"). */
export function localeFromPathname(pathname: string): Locale {
  return pathname.startsWith("/en") ? "en" : DEFAULT_LOCALE;
}
