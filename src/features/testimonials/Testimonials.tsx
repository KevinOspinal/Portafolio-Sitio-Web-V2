import { Container, Reveal, SectionTitle } from "@/components/ui";
import { testimonials } from "@/content";

import { TestimonialCard } from "./TestimonialCard";

export function Testimonials() {
  return (
    <section id="testimonios" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Testimonios"
            title="Lo que dicen de mi trabajo"
            description="Recomendaciones de compañeros y colegas con los que he trabajado."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={Math.min(index, 4) * 0.08}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
