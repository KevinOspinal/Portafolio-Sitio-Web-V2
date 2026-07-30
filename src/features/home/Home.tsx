import { Footer, HtmlLang, Navbar } from "@/components/layout";
import { getContent } from "@/content";
import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { Education } from "@/features/education";
import { Experience } from "@/features/experience";
import { Hero } from "@/features/hero";
import { Projects } from "@/features/projects";
import { Skills } from "@/features/skills";
import { Testimonials } from "@/features/testimonials";
import type { Locale } from "@/types";

interface HomeProps {
  locale: Locale;
}

/**
 * Página completa para un idioma. Navbar y Footer viven aquí, no en el layout
 * raíz, porque necesitan el idioma de la ruta y el layout raíz es común a las
 * dos (`/` y `/en`).
 */
export function Home({ locale }: HomeProps) {
  const { ui } = getContent(locale);

  return (
    <>
      <HtmlLang lang={ui.htmlLang} />
      <Navbar locale={locale} />
      <main className="flex-1">
        <Hero locale={locale} />
        <About locale={locale} />
        <Experience locale={locale} />
        <Projects locale={locale} />
        <Skills locale={locale} />
        <Education locale={locale} />
        <Testimonials locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
