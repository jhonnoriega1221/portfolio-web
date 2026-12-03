import type { SkillId } from "./skills";
import rutinea1 from "../assets/projects/rutinea/rutinea-desktop-1.png";
import rutinea2 from "../assets/projects/rutinea/rutinea-desktop-2.png";
import yamao1 from "../assets/projects/yamao/yamao-desktop-1.png";
import yamao2 from "../assets/projects/yamao/yamao-desktop-2.png";

export interface Project {
  id: string;
  name: string;
  description: string;
  stack: SkillId[];
  imageUrls: ImageMetadata[] | string[];
  demo?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: "yamao",
    imageUrls: [yamao1, yamao2],
    name: "Yamao",
    description:
      "Sistema web para gestionar y reservar escenarios deportivos en tiempo real. Incluye tres aplicaciones dedicadas según el rol: búsqueda y reserva para deportistas, control de disponibilidad para operadores y gestión de sedes para dueños.",
    stack: ["nextjs", "typescript", "tailwind", "shadcn"],
    demo: "https://dev.d2m6ltoh6qkc5f.amplifyapp.com/",
  },
  {
    id: "rutinea",
    name: "Rutinea",
    imageUrls: [rutinea1, rutinea2],
    description:
      "Aplicación web para gestionar hábitos con programación flexible (diaria, por días específicos o frecuencia semanal). Incluye dashboard con pendientes y completadas del día, mapa de calor de actividad, agenda por fecha e historial individual en calendario.",
    stack: ["angular", "typescript", "tailwind"],
    demo: "https://purple-pond-097b29210.2.azurestaticapps.net/",
    repo: "https://github.com/jhonnoriega1221/rutinea-web/",
  },
];
