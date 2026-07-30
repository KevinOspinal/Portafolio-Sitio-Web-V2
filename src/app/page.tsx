import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { Education } from "@/features/education";
import { Experience } from "@/features/experience";
import { Hero } from "@/features/hero";
import { Projects } from "@/features/projects";
import { Skills } from "@/features/skills";
import { Testimonials } from "@/features/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Testimonials />
      <Contact />
    </>
  );
}
