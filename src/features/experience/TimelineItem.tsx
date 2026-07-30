import { Badge } from "@/components/ui";
import { formatDateRange } from "@/lib";
import type { ExperienceItem } from "@/types";

interface TimelineItemProps {
  item: ExperienceItem;
  isLast: boolean;
}

export function TimelineItem({ item, isLast }: TimelineItemProps) {
  return (
    <li className="relative pl-10">
      <span
        aria-hidden="true"
        className="border-accent bg-background absolute top-1.5 left-0 size-3 rounded-full border-2"
      />
      {!isLast ? (
        <span
          aria-hidden="true"
          className="bg-border absolute top-4 left-[5px] h-[calc(100%+1.5rem)] w-px"
        />
      ) : null}

      <p className="text-accent text-sm font-medium">
        {formatDateRange(item.startDate, item.endDate)}
      </p>
      <h3 className="text-foreground mt-1 text-lg font-semibold">
        {item.role} · {item.company}
      </h3>
      <p className="text-muted-foreground text-sm">{item.location}</p>
      <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base">
        {item.summary}
      </p>

      {item.highlights.length > 0 ? (
        <ul className="text-muted-foreground marker:text-accent mt-3 list-disc space-y-1 pl-5 text-sm">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      ) : null}

      {item.stack.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {item.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      ) : null}
    </li>
  );
}
