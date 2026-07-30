import type { ExperienceItem, Locale } from "@/types";

import { TimelineItem } from "./TimelineItem";

interface TimelineProps {
  items: ExperienceItem[];
  locale: Locale;
  /** Etiqueta del rol en curso ("actual" / "current"). */
  currentLabel: string;
}

export function Timeline({ items, locale, currentLabel }: TimelineProps) {
  return (
    <ol className="space-y-12">
      {items.map((item, index) => (
        <TimelineItem
          key={item.id}
          item={item}
          isLast={index === items.length - 1}
          locale={locale}
          currentLabel={currentLabel}
        />
      ))}
    </ol>
  );
}
