import { cn } from "@/lib/cn";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
  /** Número de sección (1-based). Se muestra como "01", "02"… en monoespaciada. */
  index?: number;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  className,
  align = "left",
  index,
}: SectionTitleProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center",
          )}
        >
          {index !== undefined ? (
            <span className="text-accent font-mono text-xs font-medium tabular-nums">
              {String(index).padStart(2, "0")}
            </span>
          ) : null}
          <span aria-hidden="true" className="bg-accent/40 h-px w-8" />
          <span className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
            {eyebrow}
          </span>
        </div>
      ) : null}
      <h2 className="text-foreground mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="text-muted-foreground mt-4 text-base leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
