import type { EducationItem } from "@/types";

export const education: EducationItem[] = [
  {
    id: "tecnologia-desarrollo-software",
    title: "Tecnología en Desarrollo de Software",
    institution: "Fundación Universitaria Católica Lumen Gentium",
    period: "2021 - 2024",
    type: "titulo",
  },
  {
    id: "diplomado-programacion-basica",
    title: "Diplomado en Programación Básica",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "mar 2022 - abr 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/fundamentos-programacion.jpg",
      alt: "Certificado del diplomado en Programación Básica",
    },
  },
  {
    id: "diplomado-fundamentos-programacion",
    title: "Diplomado en Fundamentos de Programación",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "ene 2022 - abr 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/fundamentos-programacion-2.jpg",
      alt: "Certificado del diplomado en Fundamentos de Programación",
    },
  },
  {
    id: "diplomado-aplicaciones-web",
    title: "Diplomado en Aplicaciones Web",
    institution: "Universidad de Caldas · Misión TIC 2022 · 800 h",
    period: "ago 2022 - dic 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/desarrollo-web.jpg",
      alt: "Certificado del diplomado en Aplicaciones Web",
    },
  },
  {
    id: "diplomado-desarrollo-software",
    title: "Diplomado en Desarrollo de Software",
    institution: "Universidad de Caldas · Misión TIC 2022 · 200 h",
    period: "jun 2022 - oct 2022",
    type: "diplomado",
    image: {
      src: "/images/certs/desarrollo-software.jpg",
      alt: "Certificado del diplomado en Desarrollo de Software",
    },
  },
  {
    id: "scrum-foundation",
    title: "SCRUM Foundation",
    institution: "CertiProf",
    period: "oct 2022",
    type: "certificacion",
    image: {
      src: "/images/certs/scrum-foundation.jpg",
      alt: "Certificado SCRUM Foundation de CertiProf",
    },
  },
];
