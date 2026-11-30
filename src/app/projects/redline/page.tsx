import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ReelCarousel } from "@/components/reel-carousel";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { episodes } from "@/data/episodes";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "REDLINE — кинематографичный авторский сериал",
  description:
    "REDLINE — оригинальный визуальный сериал, созданный студией ФОРМА. Автомобильный мир, персонажи, атмосфера и сюжет в кинематографичном формате.",
};

const visualLanguage = [
  {
    title: "Кинематографичный neo-noir",
    text: "Ночной город, глубокие тени, приглушённые оттенки.",
  },
  {
    title: "Глубокие тени и контрастные световые акценты",
    text: "Свет становится главным инструментом сцены.",
  },
  {
    title: "Приглушённая палитра с красными и холодными cyan-акцентами",
    text: "Красный и холодный свет — визуальная нота сериала.",
  },
  {
    title: "Выразительные ночные городские пространства",
    text: "Мокрый асфальт, фонари, отражения, тени.",
  },
  {
    title: "Автомобильная эстетика",
    text: "Машина — центральный герой кадра, а не фон.",
  },
  {
    title: "Stylized premium 3D / cinematic animation",
    text: "Стилизованная 3D-анимация с кинематографичным ритмом.",
  },
];

const productionStages = [
  "Разработка персонажей",
  "Визуальные референсы",
  "Разработка автомобиля",
  "Локации и окружение",
  "Ключевые кадры",
  "Видеосцены",
  "Монтаж / готовые эпизоды",
];

const characters = [
  {
    name: "Лея Волкова",
    role: "Главная героиня",
    text: "Втянута в закрытую систему гонок и расследует исчезновение отца.",
  },
  {
    name: "Мия «Pixel» Чен",
    role: "Специалист по цифровой информации",
    text: "Помогает Лее искать следы в мире REDLINE.",
  },
  {
    name: "Ник Рейес",
    role: "Механик и союзник",
    text: "Связан с автомобильным миром REDLINE, частный механик.",
  },
  {
    name: "Вега",
    role: "Представительница системы REDLINE",
    text: "Посредник и источник испытаний.",
  },
  {
    name: "Маркус Кейн",
    role: "Фигура из автомобильного мира",
    text: "Связан с сюжетными загадками.",
  },
];

export default function RedlinePage() {
  const redline = projects.find((project) => project.slug === "redline");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute left-1/2 top-0 h-full w-full max-w-6xl -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(200,16,46,0.14),transparent_60%)]" />
          </div>
          <div className="relative mx-auto max-w-6xl scroll-mt-16 px-6 pb-20 pt-32 sm:pb-24 lg:pt-40">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forma-red">
                Избранный проект
              </p>
              <h1 className="mt-6 font-display text-6xl text-forma-paper sm:text-7xl lg:text-8xl">
                REDLINE
              </h1>
              <h2 className="mt-6 font-display text-3xl text-balance text-forma-paper sm:text-4xl lg:text-5xl">
                Город, в котором скорость — только часть игры.
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forma-body">
                {redline?.longDescription}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#episodes"
                  className="rounded-full bg-forma-accent px-7 py-3.5 text-sm font-semibold text-forma-ink transition-opacity hover:opacity-90"
                >
                  Смотреть эпизоды
                </a>
                <Link
                  href="/contacts"
                  className="rounded-full border border-forma-line px-7 py-3.5 text-sm font-semibold text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
                >
                  Обсудить проект
                </Link>
              </div>
              {redline?.instagram ? (
                <p className="mt-8 text-sm text-forma-body">
                  Официальный Instagram:{" "}
                  <a
                    href={redline.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-forma-accent underline-offset-4 hover:underline"
                  >
                    redline.universe
                  </a>
                </p>
              ) : null}
            </Reveal>
          </div>
        </section>

        <section className="border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="О проекте"
              title="Оригинальный визуальный мир, созданный с нуля"
            />
            <Reveal>
              <div className="mt-12 max-w-3xl">
                <p className="text-xl leading-relaxed text-forma-paper sm:text-2xl">
                  REDLINE — проект, в котором визуальная концепция, персонажи,
                  автомобили, окружение и сюжет разрабатываются как части единого
                  мира.
                </p>
                <p className="mt-6 text-base leading-relaxed text-forma-body">
                  Изображения и видео объединяются в последовательность сцен,
                  сохраняющую визуальную идентичность и атмосферу. В проекте
                  важна не только каждая отдельная сцена, но и их последовательная
                  история.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Визуальный язык"
              title="Как выглядит мир REDLINE"
            />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visualLanguage.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <li className="rounded-2xl border border-forma-line bg-forma-card p-6">
                    <h3 className="font-display text-lg text-forma-paper">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-forma-body">{item.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="characters" className="scroll-mt-16 border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Персонажи"
              title="Лица и роли"
              description="Галерея строится как структура проекта: портреты и короткие карточки. Пока используются эстетичные заглушки — реальные изображения появятся вместе с подтверждёнными материалами."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {characters.map((character, index) => (
                <Reveal key={character.name} delay={index * 70}>
                  <div className="h-full rounded-2xl border border-forma-line bg-forma-card p-6">
                    <h3 className="font-display text-2xl text-forma-paper">{character.name}</h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-forma-red">
                      {character.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-forma-body">{character.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Визуальное производство"
              title="От образа — к готовому эпизоду"
            />
            <Reveal>
              <ol className="mt-12 grid gap-0 md:grid-cols-2 lg:grid-cols-4">
                {productionStages.map((stage, index) => (
                  <li
                    key={stage}
                    className="relative border-t border-forma-line p-6 md:border-l md:border-t-0"
                  >
                    <span className="font-display text-sm text-forma-red">0{index + 1}</span>
                    <p className="mt-4 text-base text-forma-paper">{stage}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section id="episodes" className="scroll-mt-16 border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Эпизоды"
              title="Смотреть REDLINE"
              description="Главный опубликованный кейс студии. Эпизоды выходят в формате Reels / 9:16, основной язык — русский, субтитров в сборке нет."
            />
            <div className="mt-14">
              <ReelCarousel />
            </div>
            <div className="mt-14 space-y-6">
              {episodes.map((episode, index) => (
                <Reveal key={episode.id} delay={index * 60}>
                  <article className="rounded-2xl border border-forma-line bg-forma-card p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="rounded-full border border-forma-line px-3 py-1 text-xs font-medium uppercase tracking-wider text-forma-body">
                        Серия {episode.number}
                      </span>
                      {episode.title ? (
                        <h3 className="font-display text-2xl text-forma-paper">{episode.title}</h3>
                      ) : (
                        <h3 className="font-display text-2xl text-forma-paper">Серия {episode.number}</h3>
                      )}
                      <span
                        className={`ml-auto rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider ${
                          episode.status === "published"
                            ? "bg-forma-accent/10 text-forma-accent"
                            : episode.status === "in-production"
                            ? "bg-forma-red/10 text-forma-red"
                            : "bg-forma-line/30 text-forma-body"
                        }`}
                      >
                        {episode.status === "published"
                          ? "Опубликована"
                          : episode.status === "in-production"
                          ? "В производстве"
                          : "Готова"}
                      </span>
                    </div>
                    <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-forma-body">
                      {episode.duration ? <div>Длительность: {episode.duration}</div> : null}
                      {episode.format ? <div>Формат: {episode.format}</div> : null}
                      {episode.publishDate ? (
                        <div>Опубликована: {episode.publishDate}</div>
                      ) : null}
                    </dl>
                    {episode.stats ? (
                      <div className="mt-6 flex flex-wrap gap-6 border-t border-forma-line pt-6 text-sm">
                        {episode.stats.views ? <span>Смотры: {episode.stats.views}</span> : null}
                        {episode.stats.likes ? <span>Лайки: {episode.stats.likes}</span> : null}
                        {episode.stats.saves ? <span>Сохранения: {episode.stats.saves}</span> : null}
                        {episode.stats.reposts ? <span>Репосты: {episode.stats.reposts}</span> : null}
                        {episode.stats.subscriptions ? <span>Новые подписки: {episode.stats.subscriptions}</span> : null}
                      </div>
                    ) : null}
                    {episode.video ? (
                      <div className="mt-6 overflow-hidden rounded-2xl border border-forma-line bg-black">
                        <video
                          controls
                          playsInline
                          muted
                          preload="metadata"
                          poster={episode.poster}
                          className="aspect-video w-full"
                        >
                          <source src={episode.video} />
                          Ваш браузер не поддерживает видео.
                        </video>
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 text-center sm:py-24">
            <Reveal>
              <h2 className="font-display text-3xl text-balance text-forma-paper sm:text-4xl">
                Визуальные истории начинаются с идеи.
              </h2>
              <Link
                href="/contacts"
                className="mt-10 inline-block rounded-full bg-forma-accent px-8 py-4 text-sm font-semibold text-forma-ink transition-opacity hover:opacity-90"
              >
                Обсудить проект
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
