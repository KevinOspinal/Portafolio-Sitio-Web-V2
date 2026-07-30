import { Quote } from "lucide-react";

import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="border-border bg-card hover:border-border-strong relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1">
      <Quote
        className="text-accent/10 absolute -top-2 -right-2 size-24"
        aria-hidden="true"
      />
      <blockquote className="text-muted-foreground relative flex-1 text-sm leading-relaxed">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="border-border/70 relative border-t pt-4">
        <p className="text-foreground text-sm font-semibold">
          {testimonial.author}
        </p>
        <p className="text-muted-foreground mt-0.5 text-xs">
          {testimonial.role}
        </p>
        <p className="text-muted-foreground/80 mt-1.5 font-mono text-[11px]">
          {testimonial.relationship}
        </p>
      </figcaption>
    </figure>
  );
}
