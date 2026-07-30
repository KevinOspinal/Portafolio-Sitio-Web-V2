export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  /** Un string por párrafo, para la sección "Sobre mí". */
  summary: string[];
  location: string;
  photo: {
    src: string;
    alt: string;
  };
  cvHref: string;
  email: string;
  socialLinks: SocialLink[];
}
