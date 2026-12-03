import theempiretech from "../assets/logos/the-empire-tech-logo.jpg";
import devcol from "../assets/logos/devcol-logo.jpg";
import wigilabs from "../assets/logos/wigilabs-logo.jpg";

export interface Experience {
  id: string;
  company: string;
  period: string;
  role: string;
  description: string;
  logo?: ImageMetadata | string;
}

export const experience: Experience[] = [
  {
    id: "theempiretech",
    logo: theempiretech,
    company: "The Empire Tech",
    role: "Frontend Engineer (Freelance)",
    period: "Mar 2026 - Jun 2026",
    description:
      "Desarrollo front-end en Next.js de tres vistas por rol (deportistas, administradores y operadores) para reserva de canchas en tiempo real con WebSockets, geolocalización, filtros y backoffice operativo.",
  },
  {
    id: "devcol",
    logo: devcol,
    company: "DevCol",
    role: "Full Stack Developer",
    period: "Abr 2025 - Abr 2026",
    description:
      "Creación de editor visual WYSIWYG para landings y mailings, plugin de Figma con IA para convertir diseños a HTML y plataforma CMS de aprendizaje con Vue.js y NestJS.",
  },
  {
    id: "wigilabs",
    company: "Wigilabs",
    logo: wigilabs,
    role: "Frontend Engineer",
    period: "Abr 2023 - Abr 2025",
    description:
      "Creé una librería de componentes y utilidades en JavaScript/Vite vía NPM que redujo en un 80% los tiempos de desarrollo, además, participé en módulos JavaScript para Mi Claro App y mantuve Mi Claro Web con Angular y RxJS, bajando un 65% los errores reportados.",
  },
];
