import { Badge } from "@/components/ui";
import { formatDateRange } from "@/lib";
import { cn } from "@/lib/cn";
import type { ExperienceItem, Locale } from "@/types";

interface TimelineItemProps {
  item: ExperienceItem;
  isLast: boolean;
  locale: Locale;
  currentLabel: string;
}

export function TimelineItem({
  item,
  isLast,
  locale,
  currentLabel,
}: TimelineItemProps) {
  const isCurrent = item.endDate === null;

  return (
    <li className="relative pl-10 sm:pl-12">
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 left-0 size-3.5 rounded-full border-2",
          isCurrent
            ? "border-accent bg-accent"
            : "border-border-strong bg-background",
        )}
      />
      {isCurrent ? (
        <span
          aria-hidden="true"
          className="bg-accent animate-status-ping absolute top-1 left-0 size-3.5 rounded-full"
        />
      ) : null}
      {!isLast ? (
        // Arranca bajo el punto (top-6) y llega al punto siguiente: alto del
        // ítem − 1.5rem + el `space-y-12` (3rem) del contenedor + 0.25rem.
        <span
          aria-hidden="true"
          className="bg-border absolute top-6 left-[6px] h-[calc(100%+1.75rem)] w-px"
        />
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <p className="text-accent font-mono text-xs tracking-wide">
          {formatDateRange(item.startDate, item.endDate, locale)}
        </p>
        {isCurrent ? (
          <span className="border-accent/30 bg-accent-soft text-accent rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide uppercase">
            {currentLabel}
          </span>
        ) : null}
      </div>

      <h3 className="text-foreground mt-2.5 text-lg font-semibold tracking-tight sm:text-xl">
        {item.role} · {item.company}
      </h3>
      <p className="text-muted-foreground mt-1 font-mono text-xs">
        {item.location}
      </p>
      <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
        {item.summary}
      </p>

      {item.highlights.length > 0 ? (
        <ul className="text-muted-foreground mt-4 space-y-2 text-sm">
          {item.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span
                aria-hidden="true"
                className="bg-accent/50 mt-2 h-px w-3 shrink-0"
              />
              <span className="leading-relaxed">{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {item.stack.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {item.stack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      ) : null}
    </li>
  );
}
