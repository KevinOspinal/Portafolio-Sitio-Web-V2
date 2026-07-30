import { Container, Reveal, SectionTitle } from "@/components/ui";
import { experience } from "@/content";

import { Timeline } from "./Timeline";

export function Experience() {
  return (
    <section id="experiencia" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="Experiencia" title="Trayectoria profesional" />
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <Timeline items={experience} />
        </Reveal>
      </Container>
    </section>
  );
}
