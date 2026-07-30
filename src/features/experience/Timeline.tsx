import type { ExperienceItem } from "@/types";

import { TimelineItem } from "./TimelineItem";

interface TimelineProps {
  items: ExperienceItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <ol className="space-y-10">
      {items.map((item, index) => (
        <TimelineItem
          key={item.id}
          item={item}
          isLast={index === items.length - 1}
        />
      ))}
    </ol>
  );
}
