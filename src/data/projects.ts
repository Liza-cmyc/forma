import { asset } from "@/lib/base-path";

export type ProjectStatus = "published" | "in-production" | "draft";

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  status: ProjectStatus;
  featured?: boolean;
  href: string;
  accent: string;
  instagram?: string;
  heroVideo?: string;
  heroPoster?: string;
  projectHeroVideo?: string;
  projectHeroPoster?: string;
}

export const projects: Project[] = [
  {
    slug: "redline",
    title: "REDLINE",
    category: "Оригинальный кинематографичный AI-сериал / визуальный проект",
    description:
      "История о закрытой системе гонок, загадках прошлого и поиске ответов.",
    longDescription:
      "REDLINE — авторский кинематографичный сериал, созданный с использованием генеративных инструментов. История о закрытой системе гонок, загадках прошлого и поиске ответов. Автомобильные сцены, визуальная атмосфера и повествование соединяются в единый мир.",
    status: "published",
    featured: true,
    href: asset("/projects/redline"),
    accent: "#C8102E",
    instagram: "https://www.instagram.com/redline.universe/",
    heroVideo: asset("/media/forma/projects/redline/hero-home.mp4"),
    heroPoster: asset("/media/forma/projects/redline/frames/010.png"),
    projectHeroVideo: asset("/media/forma/projects/redline/hero-redline.mp4"),
    projectHeroPoster: asset("/media/forma/projects/redline/frames/010.png"),
  },
];
