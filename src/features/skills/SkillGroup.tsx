import { BrandIcon } from "@/components/ui";
import type { Skill, SkillCategory } from "@/types";

interface SkillGroupProps {
  category: SkillCategory;
  skills: Skill[];
}

export function SkillGroup({ category, skills }: SkillGroupProps) {
  return (
    <div>
      <h3 className="text-muted-foreground text-sm font-semibold tracking-wide uppercase">
        {category}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="border-border bg-card text-foreground flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium"
          >
            <BrandIcon icon={skill.icon} className="size-4" />
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
