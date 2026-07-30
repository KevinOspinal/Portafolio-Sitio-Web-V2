import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { siGithub } from "simple-icons";

import {
  BrandIcon,
  Button,
  Container,
  IconLink,
  Reveal,
} from "@/components/ui";
import { LinkedInIcon } from "@/components/ui/icons/LinkedInIcon";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { getHeroStats } from "./stats";

/** "Cali, Valle del Cauca, Colombia" → "Cali, Colombia". */
function shortLocation(location: string): string {
  const parts = location.split(",").map((part) => part.trim());
  if (parts.length < 2) return location;
  return `${parts[0]}, ${parts[parts.length - 1]}`;
}

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const { profile, ui } = getContent(locale);
  const github = profile.socialLinks.find((link) => link.platform === "github");
  const linkedin = profile.socialLinks.find(
    (link) => link.platform === "linkedin",
  );

  const [firstName, ...lastName] = profile.name.split(" ");
  // `role` viene como "Full Stack Developer — Vue/Nuxt · React/Next · …":
  // el título va al eyebrow y el stack a la línea monoespaciada bajo el tagline.
  const [roleTitle, roleStack] = profile.role
    .split("—")
    .map((part) => part.trim());
  const stats = getHeroStats(locale);

  return (
    <section
      id="inicio"
      className="border-border relative overflow-hidden border-b"
    >
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-radial pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="bg-accent/10 pointer-events-none absolute -top-48 left-1/2 h-96 w-[46rem] -translate-x-1/2 rounded-full blur-3xl"
      />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-12 py-16 sm:gap-14 sm:py-24 lg:grid-cols-[1.45fr_1fr] lg:gap-20 lg:py-28">
          <div>
            <Reveal y={12}>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="bg-accent h-4 w-1 rounded-full"
                />
                <span className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
                  {roleTitle}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} y={20} blur>
              <h1 className="text-foreground mt-6 text-[2.6rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="block">{firstName}</span>
                <span className="text-muted-foreground block">
                  {lastName.join(" ")}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16} y={16}>
              <p className="text-muted-foreground mt-7 max-w-xl text-lg leading-relaxed text-pretty">
                {profile.tagline}
              </p>
              {roleStack ? (
                <p className="text-muted-foreground/80 mt-4 font-mono text-xs sm:text-sm">
                  {roleStack}
                </p>
              ) : null}
            </Reveal>

            <Reveal
              delay={0.24}
              y={16}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm"
            >
              {profile.availability ? (
                <span className="text-foreground inline-flex items-center gap-2.5 font-medium">
                  <span className="relative flex size-2">
                    <span
                      aria-hidden="true"
                      className="animate-status-ping absolute inline-flex size-full rounded-full bg-emerald-500"
                    />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  {profile.availability}
                </span>
              ) : null}
              <span className="text-muted-foreground inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" />
                {shortLocation(profile.location)}
              </span>
            </Reveal>

            <Reveal
              delay={0.32}
              y={16}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Button href="#proyectos" className="group">
                {ui.hero.viewProjects}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button href={profile.cvHref} download variant="outline">
                <Download className="size-4" aria-hidden="true" />
                {ui.hero.downloadCv}
              </Button>
              <span
                aria-hidden="true"
                className="bg-border mx-1 hidden h-6 w-px sm:block"
              />
              <div className="flex items-center gap-2">
                {github ? (
                  <IconLink href={github.href} label={github.label}>
                    <BrandIcon
                      icon={{
                        kind: "brand",
                        title: siGithub.title,
                        hex: siGithub.hex,
                        path: siGithub.path,
                      }}
                      className="size-5"
                    />
                  </IconLink>
                ) : null}
                {linkedin ? (
                  <IconLink href={linkedin.href} label={linkedin.label}>
                    <LinkedInIcon className="size-5" />
                  </IconLink>
                ) : null}
              </div>
            </Reveal>

            <Reveal
              delay={0.4}
              y={16}
              className="border-border mt-10 border-t pt-7 sm:mt-12"
            >
              <dl className="flex flex-wrap gap-x-8 gap-y-5 sm:gap-x-12">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-foreground font-mono text-2xl font-semibold tabular-nums sm:text-3xl">
                      {stat.value}
                    </dd>
                    <p
                      aria-hidden="true"
                      className="text-muted-foreground mt-1.5 text-xs tracking-[0.12em] uppercase"
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal
            delay={0.2}
            y={24}
            scale={0.96}
            className="order-first lg:order-none"
          >
            <div className="relative mx-auto w-fit lg:mx-0 lg:ml-auto">
              <div
                aria-hidden="true"
                className="border-border/70 absolute -inset-3 rounded-[1.75rem] border sm:-inset-4"
              />
              <div
                aria-hidden="true"
                className="bg-accent/20 absolute -inset-6 -z-10 rounded-[2rem] blur-2xl"
              />
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={360}
                height={440}
                priority
                sizes="(min-width: 1024px) 360px, 176px"
                className="border-border bg-muted relative size-44 rounded-2xl border object-cover object-center sm:size-52 lg:h-[26rem] lg:w-[22rem]"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
