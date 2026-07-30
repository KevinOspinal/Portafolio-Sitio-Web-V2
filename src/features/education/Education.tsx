import { Container, Reveal, SectionTitle } from "@/components/ui";
import { education } from "@/content";

import { EducationGrid } from "./EducationGrid";

export function Education() {
  return (
    <section id="educacion" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Educación"
            title="Formación y certificaciones"
          />
        </Reveal>
        <div className="mt-12">
          <EducationGrid items={education} />
        </div>
      </Container>
    </section>
  );
}
