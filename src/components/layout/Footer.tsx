import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";

import { BrandIcon, Container, IconLink } from "@/components/ui";
import { LinkedInIcon } from "@/components/ui/icons/LinkedInIcon";
import { profile } from "@/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-border bg-background border-t">
      <Container className="flex flex-col items-center gap-6 py-12 text-center">
        <p className="text-muted-foreground max-w-md text-sm">
          Aprendiendo y creando cada día. Hablemos de tu próximo proyecto.
        </p>

        <div className="flex items-center gap-3">
          {profile.socialLinks.map((link) => (
            <IconLink key={link.platform} href={link.href} label={link.label}>
              {link.platform === "github" ? (
                <BrandIcon
                  icon={{
                    kind: "brand",
                    title: siGithub.title,
                    hex: siGithub.hex,
                    path: siGithub.path,
                  }}
                  className="size-5"
                />
              ) : link.platform === "linkedin" ? (
                <LinkedInIcon className="size-5" />
              ) : (
                <Mail className="size-5" aria-hidden="true" />
              )}
            </IconLink>
          ))}
        </div>

        <p className="text-muted-foreground text-xs">
          © {year} Kevin Acevedo. Todos los derechos reservados.
        </p>
      </Container>
    </footer>
  );
}
