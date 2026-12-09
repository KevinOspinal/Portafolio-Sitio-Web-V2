import { Factory, FlaskConical, ShieldCheck, Store } from "lucide-react";

import { Reveal, Section, SectionTitle } from "@/components/ui";
import { getContent } from "@/content";
import type { Locale } from "@/types";

const FOCUS_ICONS = { Store, Factory, ShieldCheck, FlaskConical } as const;

interface AboutProps {
  locale: Locale;
}

export function About({ locale }: AboutProps) {
  const { profile, ui } = getContent(locale);
  const [lead, ...rest] = profile.summary;

  return (
    <Section id="sobre-mi" tone="surface" size="wide">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-20">
        <Reveal>
          {/* Sticky en desktop: el título acompaña la lectura de un bloque largo
              en vez de perderse al hacer scroll. */}
          <SectionTitle
            index={1}
            eyebrow={ui.about.eyebrow}
            title={ui.about.title}
            className="lg:sticky lg:top-28"
          />
        </Reveal>

        <Reveal delay={0.1} className="max-w-3xl">
          {lead ? (
            <p className="text-foreground text-lg leading-relaxed text-pretty sm:text-xl">
              {lead}
            </p>
          ) : null}
          <div className="mt-6 space-y-5">
            {rest.map((paragraph) => (
              <p
                key={paragraph}
                className="text-muted-foreground text-base leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <h3 className="text-foreground mt-12 text-lg font-semibold tracking-tight">
            {ui.about.focusTitle}
          </h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {profile.focus.map((area) => {
              const Icon = FOCUS_ICONS[area.icon];
              return (
                <li
                  key={area.title}
                  className="border-border bg-card rounded-2xl border p-5"
                >
                  <Icon className="text-accent size-5" aria-hidden="true" />
                  <h4 className="text-foreground mt-3 font-semibold">
                    {area.title}
                  </h4>
                  <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                    {area.text}
                  </p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
