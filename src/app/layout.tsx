import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import { Footer, Navbar } from "@/components/layout";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { profile } from "@/content";
import { siteConfig } from "@/lib";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.name} — Full Stack Developer`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description: profile.tagline,
  keywords: [
    "Full Stack Developer",
    "Vue",
    "Nuxt",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Kevin Acevedo",
  ],
  authors: [{ name: profile.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: siteConfig.url,
    title,
    description: profile.tagline,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.tagline,
  },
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
    <html
      lang="es"
      className={`${inter.variable} antialiased`}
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
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
