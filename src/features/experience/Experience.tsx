import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { Timeline } from "./Timeline";

interface ExperienceProps {
  locale: Locale;
}

export function Experience({ locale }: ExperienceProps) {
  const { experience, ui } = getContent(locale);

  return (
    <Section id="experiencia">
      <Reveal>
        <SectionTitle
          index={2}
          eyebrow={ui.experience.eyebrow}
          title={ui.experience.title}
        />
      </Reveal>
      <Reveal delay={0.1} className="mt-14">
        <Timeline
          items={experience}
          locale={locale}
          currentLabel={ui.experience.current}
        />
      </Reveal>
    </Section>
  );
}
