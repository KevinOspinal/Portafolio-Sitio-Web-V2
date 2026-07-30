import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { TestimonialCard } from "./TestimonialCard";

interface TestimonialsProps {
  locale: Locale;
}

export function Testimonials({ locale }: TestimonialsProps) {
  const { testimonials, ui } = getContent(locale);

  return (
    <Section id="testimonios" size="wide">
      <Reveal>
        <SectionTitle
          index={6}
          eyebrow={ui.testimonials.eyebrow}
          title={ui.testimonials.title}
          description={ui.testimonials.description}
        />
      </Reveal>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal
            key={testimonial.id}
            delay={Math.min(index, 4) * 0.08}
            y={24}
            scale={0.98}
            className="h-full"
          >
            <TestimonialCard testimonial={testimonial} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
