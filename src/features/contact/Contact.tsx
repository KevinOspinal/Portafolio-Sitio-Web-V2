import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";

import {
  BrandIcon,
  Button,
  Container,
  IconLink,
  Reveal,
  SectionTitle,
} from "@/components/ui";
import { LinkedInIcon } from "@/components/ui/icons/LinkedInIcon";
import { profile } from "@/content";

import { CopyEmailButton } from "./CopyEmailButton";

export function Contact() {
  const github = profile.socialLinks.find((link) => link.platform === "github");
  const linkedin = profile.socialLinks.find(
    (link) => link.platform === "linkedin",
  );

  return (
    <section id="contacto" className="py-20 sm:py-28">
      <Container className="text-center">
        <Reveal>
          <SectionTitle
            align="center"
            eyebrow="Contacto"
            title="Hablemos"
            description="¿Tienes un proyecto en mente o una oportunidad para conversar? Escríbeme."
          />
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href={`mailto:${profile.email}`}>
            <Mail className="size-4" aria-hidden="true" />
            Enviar correo
          </Button>
          <CopyEmailButton email={profile.email} />
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-8 flex items-center justify-center gap-3"
        >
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
