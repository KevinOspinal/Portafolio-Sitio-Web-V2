import type { UiStrings } from "@/types";

export const ui: UiStrings = {
  localeName: "English",
  htmlLang: "en",
  nav: {
    label: "Main navigation",
    mobileLabel: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    languageLabel: "Change language",
  },
  hero: {
    viewProjects: "View projects",
    downloadCv: "Download CV",
    statYears: "years of experience",
    statCompanies: "companies",
    statProjects: "projects",
    statTechnologies: "technologies",
  },
  about: {
    eyebrow: "About me",
    title: "Get to know me",
    focusTitle: "What I do",
  },
  experience: {
    eyebrow: "Experience",
    title: "Professional background",
    current: "current",
  },
  projects: {
    eyebrow: "Projects",
    title: "Featured projects",
    description:
      "My own products, shop-floor systems and work for clients and teams. Browse the screenshots with the arrows and tap them to enlarge.",
    academicTitle: "Academic projects",
    schemaTag: "schematic",
    gallery: {
      carousel: "carousel",
      slide: "screenshot",
      label: "Screenshots of",
      of: "of",
      previous: "Previous screenshot",
      next: "Next screenshot",
      goTo: "Go to screenshot",
      zoom: "Enlarge screenshot",
      close: "Close",
    },
  },
  skills: {
    eyebrow: "Skills",
    title: "Technologies and tools",
    categories: {
      Frontend: "Frontend",
      Backend: "Backend",
      "Bases de datos": "Databases",
      DevOps: "DevOps",
      "Testing & calidad": "Testing & quality",
      "Validación & Compliance": "Validation & Compliance",
      Metodologías: "Methodologies",
    },
  },
  education: {
    eyebrow: "Education",
    title: "Degrees and certifications",
    types: {
      titulo: "Degree",
      diplomado: "Diploma",
      certificacion: "Certification",
    },
    zoomLabel: "Enlarge certificate",
    close: "Close",
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "What people say about my work",
    description:
      "Recommendations from teammates and colleagues I've worked with.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's talk",
    description:
      "Have a project in mind or an opportunity to discuss? Drop me a line.",
    sendEmail: "Send email",
    copyEmail: "Copy email",
    copied: "Copied!",
  },
  footer: {
    tagline:
      "Learning and building every day. Let's talk about your next project.",
    rights: "All rights reserved.",
  },
};
