import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Kevin Alexander Acevedo",
  role: "Full Stack Developer — Vue/Nuxt · React/Next · Node.js · PostgreSQL",
  // Dual purpose: it is the hero paragraph and also the site's meta description.
  // The key part goes first so it survives search-engine truncation.
  tagline:
    "Full stack developer specialized in mission-critical industrial systems: real-time MES, microservices and ERP integrations, and computerized systems validation in regulated environments.",
  summary: [
    "Software development technologist with experience in full-stack development, computerized systems validation and administration of technology environments. I have worked with technologies such as JavaScript, Python, Java, PostgreSQL, Docker and Linux, focusing on building scalable, secure and maintainable solutions.",
    "On the frontend, I work with React, Next.js, React Query, Tailwind CSS, HTML and CSS, and I'm comfortable turning Figma designs into functional, accessible interfaces.",
    "I also have solid knowledge of version control with Git and development best practices. I have taken part in projects requiring software validation under standards such as CFR21 Part 11 and GAMP 5, ensuring regulatory compliance. On top of that, I have experience administering GNU/Linux systems, configuring servers and deploying applications in Docker environments. My profile combines technical skills, critical thinking and a strong focus on collaboration and code quality.",
  ],
  location: "Cali, Valle del Cauca, Colombia",
  availability: "Open to opportunities",
  careerStart: "2023-02",
  photo: {
    src: "/images/profile.jpg",
    alt: "Profile photo of Kevin Alexander Acevedo",
  },
  cvHref: "/cv/Kevin_Acevedo_CV_EN.pdf",
  email: "kevinospinal12@gmail.com",
  socialLinks: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/KevinOspinal",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kevin-acevedoo/",
    },
    {
      platform: "email",
      label: "Email",
      href: "mailto:kevinospinal12@gmail.com",
    },
  ],
};
