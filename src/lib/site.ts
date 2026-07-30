/**
 * URL pública del sitio ya desplegado. Se toma de una env var porque no se
 * conoce en tiempo de escritura del código (Vercel la asigna después del
 * primer deploy); "https://example.com" es un placeholder explícito, nunca
 * un dominio real inventado. Configúrala en Vercel / tu entorno antes de
 * desplegar (ver README).
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
};
