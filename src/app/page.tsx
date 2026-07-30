import type { Metadata } from "next";

import { getContent } from "@/content";
import { Home } from "@/features/home";

const { profile } = getContent("es");
const title = `${profile.name} — Full Stack Developer`;

export const metadata: Metadata = {
  title,
  description: profile.tagline,
  keywords: [
    "Full Stack Developer",
    "Vue",
    "Nuxt",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Microservicios",
    "Kevin Acevedo",
  ],
  authors: [{ name: profile.name }],
  alternates: {
    canonical: "/",
    languages: { es: "/", en: "/en" },
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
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

export default function Page() {
  return <Home locale="es" />;
}
