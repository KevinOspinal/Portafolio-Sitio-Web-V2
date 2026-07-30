import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";

import { MotionProvider } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/lib";
import { DEFAULT_LOCALE } from "@/types";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Monoespaciada de acento: eyebrows, numeración de secciones, metadatos y stack.
// Es la que le da el registro "de developer" al sitio sin recurrir a efectos.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// El título y la descripción concretos los define cada página, porque dependen
// del idioma de la ruta; aquí sólo queda lo que es común a todo el sitio.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
};

// Se ejecuta antes del primer paint para evitar el flash de tema incorrecto
// (ver DECISIONS.md, ADR-0004). Es el único script inline de todo el proyecto.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `lang` arranca en el idioma por defecto y cada página lo ajusta con
    // <HtmlLang>: con output: "export" sólo existe un root layout.
    <html
      lang={DEFAULT_LOCALE}
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground flex min-h-screen flex-col">
        {/* next/script con beforeInteractive es el único mecanismo del App Router que
            garantiza ejecución antes de hidratar; un <script> crudo en un Server
            Component no se ejecuta (ver DECISIONS.md, ADR-0004). Next lo inyecta en
            el <head> real independientemente de dónde se declare en el árbol, pero
            la documentación oficial lo coloca dentro de <body>, no en un <head> manual. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
