import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Kevin Alexander Acevedo",
  role: "Full Stack Developer — Vue/Nuxt · React/Next · Node.js · PostgreSQL",
  // Doble uso: es el párrafo del hero y también la meta description del sitio.
  // Lo importante va al principio para que sobreviva al recorte en buscadores.
  tagline:
    "Desarrollador full stack especializado en sistemas industriales críticos: MES en tiempo real, microservicios e integraciones con ERP, y validación de sistemas informáticos en entornos regulados.",
  summary: [
    "Tecnólogo en desarrollo de software con más de 4 años de experiencia en desarrollo full-stack, validación de sistemas informáticos y administración de entornos tecnológicos. He trabajado con tecnologías como JavaScript, Python, Java, PostgreSQL, Docker y Linux, centrándome en la creación de soluciones escalables, seguras y mantenibles.",
    "En frontend trabajo con Vue y Nuxt, React y Next.js, TypeScript y Tailwind CSS, y transformo diseños de Figma en interfaces funcionales y accesibles. En backend, con Node.js (Express y NestJS) y Python (Flask) sobre PostgreSQL.",
    "También poseo sólidos conocimientos de control de versiones con Git y de las mejores prácticas de desarrollo. He participado en proyectos que requieren validación de software bajo estándares como CFR21 Parte 11 y GAMP 5, garantizando el cumplimiento normativo. Además, tengo experiencia en administración de sistemas GNU/Linux, configuración de servidores e implementación de aplicaciones en entornos Docker. Mi perfil combina habilidades técnicas, pensamiento crítico y una fuerte orientación al trabajo colaborativo y a la calidad del código.",
  ],
  focus: [
    {
      icon: "Store",
      title: "Productos de punta a punta",
      text: "Diseño, construyo y despliego mis propios productos: Zenda, SuperZenda y Prendix, sistemas de venta para restaurantes, supermercados y tiendas de ropa donde cada negocio ve solo sus datos.",
    },
    {
      icon: "Factory",
      title: "Sistemas industriales en tiempo real",
      text: "En planta desarrollo el MES y los tableros de producción: captura en piso, trazabilidad de lotes, WebSocket e integración con el ERP.",
    },
    {
      icon: "ShieldCheck",
      title: "Software listo para auditar",
      text: "Un año validando sistemas farmacéuticos en Baxter bajo CFR21 Part 11 y GAMP 5 me enseñó a cuidar accesos, pistas de auditoría e integridad de datos.",
    },
    {
      icon: "FlaskConical",
      title: "Calidad que se comprueba",
      text: "Más de 2.200 pruebas automatizadas entre Zenda, Prendix y Lúmina, incluidas las que verifican que ningún negocio pueda ver los datos de otro.",
    },
  ],
  location: "Cali, Valle del Cauca, Colombia",
  availability: "Abierto a oportunidades",
  careerStart: "2022-03",
  photo: {
    src: "/images/profile.jpg",
    alt: "Foto de perfil de Kevin Alexander Acevedo",
  },
  // Por ahora sólo existe la versión en inglés del CV. Cuando haya una en
  // español, se añade como Kevin_Acevedo_CV_ES.pdf y se apunta aquí.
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
      label: "Correo",
      href: "mailto:kevinospinal12@gmail.com",
    },
  ],
};
