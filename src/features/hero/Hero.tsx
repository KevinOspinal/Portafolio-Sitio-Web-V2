import { Download } from "lucide-react";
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
import { profile } from "@/content";

export function Hero() {
  const github = profile.socialLinks.find((link) => link.platform === "github");
  const linkedin = profile.socialLinks.find(
    (link) => link.platform === "linkedin",
  );

  return (
    <section id="inicio" className="border-border border-b">
      <Container className="flex flex-col items-center gap-8 py-24 text-center sm:py-32">
        <Reveal>
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={160}
            height={160}
            priority
            className="ring-border size-40 rounded-full object-cover ring-4"
          />
        </Reveal>

        <Reveal delay={0.1} className="space-y-4">
          <h1 className="text-foreground text-4xl font-bold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <p className="text-accent text-lg font-medium text-balance sm:text-xl">
            {profile.role}
          </p>
          <p className="text-muted-foreground mx-auto max-w-xl">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal
          delay={0.2}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#proyectos">Ver proyectos</Button>
          <Button href={profile.cvHref} download variant="outline">
            <Download className="size-4" aria-hidden="true" />
            Descargar CV
          </Button>
        </Reveal>

        <Reveal delay={0.3} className="flex items-center gap-3">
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
        </Reveal>
      </Container>
    </section>
  );
}
