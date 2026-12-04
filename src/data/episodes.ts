import { asset } from "@/lib/base-path";

export type EpisodeStatus = "published" | "in-production" | "ready";

export interface EpisodeStats {
  views?: string;
  likes?: string;
  saves?: string;
  reposts?: string;
  subscriptions?: string;
}

export interface Episode {
  id: string;
  number: string;
  title: string | null;
  synopsis: string;
  status: EpisodeStatus;
  publishDate: string | null;
  duration: string | null;
  format: string;
  source: string | null;
  poster?: string;
  video?: string;
  reelUrl?: string;
  stats: EpisodeStats | null;
}

export const episodes: Episode[] = [
  {
    id: "s01",
    number: "01",
    title: "Без названия",
    synopsis:
      "Лея начинает расследование исчезновения отца и получает приглашение в REDLINE. Впервые сталкивается с закрытой системой: первая гонка, первое задание, перехват чёрной машины, первая зацепка, появление серебряной эмблемы.",
    status: "ready",
    publishDate: null,
    duration: null,
    format: "Reels / 9:16",
    source: null,
    stats: null,
  },
  {
    id: "s02",
    number: "02",
    title: "Хвост",
    synopsis:
      "Лея через визитку обращается к Нику и приезжает в его подпольную мастерскую. Знакомство, короткий разговор, обмен — и возвращение к расследованию.",
    status: "published",
    publishDate: "2026-11-12",
    duration: null,
    format: "Reels / 9:16",
    source: null,
    stats: {
      views: "~4 395",
      likes: "177",
      saves: "16",
      reposts: "3",
      subscriptions: "74",
    },
  },
  {
    id: "s03",
    number: "03",
    title: "Точка входа",
    synopsis:
      "Лея получает доступ к закрытому архиву REDLINE и находит досье отца. Мия помогает вытащить запись: последний вход Алексея — 14 сентября. После этого записей нет.",
    status: "published",
    publishDate: "2026-11-20",
    duration: "~1 мин",
    format: "Reels / 9:16",
    source: null,
    stats: null,
  },
  {
    id: "s04",
    number: "04",
    title: "Чужая ставка",
    synopsis:
      "Лея ищет, что было 14 сентября. Лог ведёт к терминалу чёрной BMW и незакрытому маршруту кейса. Вега ставит фрагмент записи на гонку.",
    status: "in-production",
    publishDate: null,
    duration: null,
    format: "Reels / 9:16",
    source: null,
    poster: asset("/media/forma/projects/redline/frames/010.png"),
    video: asset("/media/forma/projects/redline/episodes/s01e04/title.mp4"),
    stats: null,
  },
];
