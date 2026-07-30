import { BrandIcon } from "@/components/ui";
import type { Skill } from "@/types";

interface SkillGroupProps {
  /** Nombre de la categoría ya traducido. */
  label: string;
  skills: Skill[];
}

export function SkillGroup({ label, skills }: SkillGroupProps) {
  return (
    <div>
      <div className="border-border flex items-baseline gap-3 border-b pb-3">
        <h3 className="text-foreground text-sm font-semibold tracking-wide">
          {label}
        </h3>
        <span className="text-muted-foreground font-mono text-xs tabular-nums">
          {String(skills.length).padStart(2, "0")}
        </span>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {skills.map((skill) => (
          <li
            key={skill.name}
            className="border-border bg-card text-foreground hover:border-accent hover:text-accent flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors"
          >
            <BrandIcon icon={skill.icon} className="size-4" />
            {skill.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
