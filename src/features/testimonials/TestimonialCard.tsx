import { Quote } from "lucide-react";

import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <figure className="border-border bg-card flex h-full flex-col gap-4 rounded-2xl border p-6">
      <Quote className="text-accent size-6" aria-hidden="true" />
      <blockquote className="text-muted-foreground flex-1 text-sm leading-relaxed sm:text-base">
        “{testimonial.quote}”
      </blockquote>
      <figcaption>
        <p className="text-foreground text-sm font-semibold">
          {testimonial.author}
        </p>
        <p className="text-muted-foreground text-xs">{testimonial.role}</p>
        <p className="text-muted-foreground mt-1 text-xs italic">
          {testimonial.relationship}
        </p>
      </figcaption>
    </figure>
  );
}
