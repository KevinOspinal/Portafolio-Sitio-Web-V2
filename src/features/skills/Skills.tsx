import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale, Skill, SkillCategory } from "@/types";

import { SkillGroup } from "./SkillGroup";

const CATEGORY_ORDER: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Bases de datos",
  "DevOps",
  "Testing & calidad",
  "Validación & Compliance",
  "Metodologías",
];

function groupByCategory(items: Skill[]): [SkillCategory, Skill[]][] {
  return CATEGORY_ORDER.map((category): [SkillCategory, Skill[]] => [
    category,
    items.filter((skill) => skill.category === category),
  ]).filter(([, categorySkills]) => categorySkills.length > 0);
}

interface SkillsProps {
  locale: Locale;
}

export function Skills({ locale }: SkillsProps) {
  const { skills, ui } = getContent(locale);
  const groups = groupByCategory(skills);

  return (
    <Section id="skills">
      <Reveal>
        <SectionTitle
          index={4}
          eyebrow={ui.skills.eyebrow}
          title={ui.skills.title}
        />
      </Reveal>
      <div className="mt-14 grid gap-10 sm:grid-cols-2">
        {groups.map(([category, categorySkills], index) => (
          <Reveal key={category} delay={Math.min(index, 4) * 0.08} y={20}>
            <SkillGroup
              label={ui.skills.categories[category]}
              skills={categorySkills}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
