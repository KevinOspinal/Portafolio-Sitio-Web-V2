import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";

import {
  BrandIcon,
  Button,
  IconLink,
  Reveal,
  Section,
  SectionTitle,
} from "@/components/ui";
import { LinkedInIcon } from "@/components/ui/icons/LinkedInIcon";
import { getContent } from "@/content";
import type { Locale } from "@/types";

import { CopyEmailButton } from "./CopyEmailButton";

interface ContactProps {
  locale: Locale;
}

export function Contact({ locale }: ContactProps) {
  const { profile, ui } = getContent(locale);
  const github = profile.socialLinks.find((link) => link.platform === "github");
  const linkedin = profile.socialLinks.find(
    (link) => link.platform === "linkedin",
  );

  return (
    <Section id="contacto" grid divider={false} className="text-center">
      <Reveal>
        <SectionTitle
          index={7}
          align="center"
          eyebrow={ui.contact.eyebrow}
          title={ui.contact.title}
          description={ui.contact.description}
        />
      </Reveal>

      <Reveal
        delay={0.1}
        className="mt-10 flex flex-wrap items-center justify-center gap-3"
      >
        <Button href={`mailto:${profile.email}`}>
          <Mail className="size-4" aria-hidden="true" />
          {ui.contact.sendEmail}
        </Button>
        <CopyEmailButton
          email={profile.email}
          copyLabel={ui.contact.copyEmail}
          copiedLabel={ui.contact.copied}
        />
      </Reveal>

      <Reveal
        delay={0.18}
        className="text-muted-foreground mt-6 font-mono text-sm"
      >
        {profile.email}
      </Reveal>

      <Reveal
        delay={0.26}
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
    </Section>
  );
}
