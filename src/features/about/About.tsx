import { Container, Reveal, SectionTitle } from "@/components/ui";
import { profile } from "@/content";

export function About() {
  return (
    <section id="sobre-mi" className="border-border border-b py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="Sobre mí" title="Conóceme mejor" />
        </Reveal>
        <Reveal delay={0.1} className="mt-8 max-w-3xl space-y-4">
          {profile.summary.map((paragraph) => (
            <p
              key={paragraph}
              className="text-muted-foreground text-base leading-relaxed sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
