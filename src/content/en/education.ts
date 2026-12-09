import type { EducationItem } from "@/types";

export const education: EducationItem[] = [
  {
    id: "tecnologia-desarrollo-software",
    title: "Associate Degree in Software Development",
    institution: "Fundación Universitaria Católica Lumen Gentium",
    period: "2021 - 2024",
    type: "titulo",
  },
  {
    id: "diplomado-programacion-basica",
    title: "Diploma in Basic Programming",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "Mar 2022 - Apr 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/fundamentos-programacion.jpg",
      alt: "Certificate for the Basic Programming diploma",
    },
  },
  {
    id: "diplomado-fundamentos-programacion",
    title: "Diploma in Programming Fundamentals",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "Jan 2022 - Apr 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/fundamentos-programacion-2.jpg",
      alt: "Certificate for the Programming Fundamentals diploma",
    },
  },
  {
    id: "diplomado-aplicaciones-web",
    title: "Diploma in Web Applications",
    institution: "Universidad de Caldas · Misión TIC 2022 · 800 h",
    period: "Aug 2022 - Dec 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/desarrollo-web.jpg",
      alt: "Certificate for the Web Applications diploma",
    },
  },
  {
    id: "diplomado-desarrollo-software",
    title: "Diploma in Software Development",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "Jun 2022 - Oct 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/desarrollo-software.jpg",
      alt: "Certificate for the Software Development diploma",
    },
  },
  {
    id: "scrum-foundation",
    title: "SCRUM Foundation",
    institution: "CertiProf",
    period: "Oct 2022",
    type: "certificacion",
    image: {
      src: "/images/certs/scrum-foundation.jpg",
      alt: "SCRUM Foundation certificate from CertiProf",
    },
  },
];
