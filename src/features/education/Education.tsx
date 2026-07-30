import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { EducationGrid } from "./EducationGrid";

interface EducationProps {
  locale: Locale;
}

export function Education({ locale }: EducationProps) {
  const { education, ui } = getContent(locale);

  return (
    <Section id="educacion" tone="surface">
      <Reveal>
        <SectionTitle
          index={5}
          eyebrow={ui.education.eyebrow}
          title={ui.education.title}
        />
      </Reveal>
      <div className="mt-14">
        <EducationGrid items={education} strings={ui.education} />
      </div>
    </Section>
  );
}
