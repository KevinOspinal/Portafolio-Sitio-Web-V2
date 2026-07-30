import { Container, Reveal, SectionTitle } from "@/components/ui";
import { skills } from "@/content";
import type { Skill, SkillCategory } from "@/types";

import { SkillGroup } from "./SkillGroup";

const CATEGORY_ORDER: SkillCategory[] = [
  "Frontend",
  "Backend",
  "Bases de datos",
  "DevOps",
  "Validación & Compliance",
  "Metodologías",
];

function groupByCategory(items: Skill[]): [SkillCategory, Skill[]][] {
  return CATEGORY_ORDER.map((category): [SkillCategory, Skill[]] => [
    category,
    items.filter((skill) => skill.category === category),
  ]).filter(([, categorySkills]) => categorySkills.length > 0);
}

export function Skills() {
  const groups = groupByCategory(skills);

  return (
    <section id="skills" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="Skills" title="Tecnologías y herramientas" />
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2">
          {groups.map(([category, categorySkills], index) => (
            <Reveal key={category} delay={Math.min(index, 4) * 0.08}>
              <SkillGroup category={category} skills={categorySkills} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
