import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HeroVisual } from "@/components/hero-visual";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

const directions = [
  {
    title: "Рекламные видео",
    text: "Короткие визуально выразительные ролики для продуктов, брендов и кампаний.",
  },
  {
    title: "Кинематографичные видео для цифровых площадок",
    text: "Reels, вертикальные ролики, тизеры и короткие визуальные истории.",
  },
  {
    title: "Визуальные концепции",
    text: "Разработка стилистики, образов, визуального мира и сценарной идеи.",
  },
  {
    title: "Визуальный контент для брендов",
    text: "Продуктовые, атмосферные и имиджевые материалы.",
  },
  {
    title: "Персонажи и визуальные миры",
    text: "Разработка образов, локаций, предметов и визуальной консистентности.",
  },
];

const processSteps = [
  {
    title: "Идея",
    text: "Определяем задачу, аудиторию, сообщение и направление.",
  },
  {
    title: "Концепция",
    text: "Формируем визуальный язык, сценарий и структуру.",
  },
  {
    title: "Производство",
    text: "Создаём визуалы, сцены, движение и собираем материал.",
  },
  {
    title: "Монтаж и финализация",
    text: "Ритм, звук, цвет, формат и подготовка итогов.",
  },
];

export default function Home() {
  const redline = projects.find((project) => project.slug === "redline");

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="relative overflow-hidden">
          {redline?.heroVideo ? (
            <div className="absolute inset-0" aria-hidden="true">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={redline.heroPoster}
                className="h-full w-full object-cover opacity-60"
              >
                <source src={redline.heroVideo} />
              </video>
              <div className="absolute inset-0 bg-gradient-to-r from-forma-ink/95 via-forma-ink/70 to-forma-ink/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-forma-ink via-forma-ink/30 to-forma-ink/25" />
            </div>
          ) : null}
          <div className="absolute inset-0">
            <HeroVisual />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="hero-blob absolute -top-24 -right-24 h-96 w-96 rounded-full bg-forma-accent/10 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
            <div className="hero-blob-red absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-forma-red/10 blur-3xl sm:h-[30rem] sm:w-[30rem]" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-32 sm:pb-24 lg:pt-40 lg:pb-32">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forma-red">
                Креативная студия визуального производства
              </p>
              <h1 className="mt-6 font-display text-6xl text-forma-paper sm:text-7xl lg:text-8xl">
                ФОРМА
              </h1>
              <h2 className="mt-8 max-w-3xl font-display text-3xl text-balance text-forma-paper sm:text-4xl lg:text-5xl">
                {site.tagline}
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-forma-body">
                {site.description}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/projects/redline"
                  className="rounded-full bg-forma-accent px-7 py-3.5 text-sm font-semibold text-forma-ink transition-opacity hover:opacity-90"
                >
                  Смотреть проекты
                </a>
                <a
                  href="/contacts"
                  className="rounded-full border border-forma-line px-7 py-3.5 text-sm font-semibold text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
                >
                  Обсудить проект
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="projects" className="border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Портфолио"
              title="Избранные проекты"
              description="Работы студии. На старте — REDLINE."
            />
            {redline ? (
              <Reveal>
                <article className="relative overflow-hidden rounded-3xl border border-forma-line bg-forma-card p-8 sm:p-10">
                  {redline.projectHeroVideo ? (
                    <div className="absolute inset-0" aria-hidden="true">
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        poster={redline.projectHeroPoster}
                        className="h-full w-full object-cover opacity-70"
                      >
                        <source src={redline.projectHeroVideo} />
                      </video>
                      <div className="absolute inset-0 bg-gradient-to-r from-forma-ink/90 via-forma-ink/55 to-transparent" />
                      <div className="absolute inset-0 bg-gradient-to-t from-forma-ink/70 via-transparent to-transparent" />
                    </div>
                  ) : null}
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-forma-red/50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-forma-red">
                        Экспериментальный авторский проект
                      </span>
                      <span className="text-sm text-forma-body">{redline.category}</span>
                    </div>
                    <h3 className="mt-6 font-display text-4xl text-forma-paper sm:text-5xl">
                      {redline.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-forma-body">
                      {redline.longDescription}
                    </p>
                    <a
                      href={redline.href}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forma-accent transition-opacity hover:opacity-80"
                    >
                      Смотреть проект
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section id="directions" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Направления"
              title="От идеи — к визуальному решению."
              description="Работаем с концепцией, атмосферой, визуальным языком и производством. Создаём рекламные и имиджевые ролики, короткие кинематографичные истории и визуальные концепции для брендов."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {directions.map((direction, index) => (
                <Reveal key={direction.title} delay={index * 80}>
                  <div className="h-full rounded-2xl border border-forma-line bg-forma-card p-6">
                    <h3 className="font-display text-xl text-forma-paper">{direction.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-forma-body">{direction.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="Процесс"
              title="Как мы строим визуальную историю"
            />
            <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <Reveal key={step.title} delay={index * 80}>
                  <li className="h-full rounded-2xl border border-forma-line p-6">
                    <span className="font-display text-sm text-forma-red">0{index + 1}</span>
                    <h3 className="mt-4 font-display text-xl text-forma-paper">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-forma-body">{step.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section id="about" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
            <SectionHeading
              eyebrow="О студии"
              title="Студия на стыке визуального искусства, сторителлинга и новых инструментов производства"
            />
            <Reveal>
              <div className="mt-12 max-w-3xl">
                <p className="text-xl leading-relaxed text-forma-paper sm:text-2xl">
                  Мы создаём визуальный контент, в котором технология служит идее, а
                  не заменяет её.
                </p>
                <p className="mt-6 text-base leading-relaxed text-forma-body">
                  ФОРМА разрабатывает концепции, создаёт кинематографичные видео и
                  визуальный контент для брендов. Клиент покупает творческую
                  концепцию, режиссуру, визуальное решение, монтаж и готовый результат,
                  а не перечень используемых инструментов.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-forma-line bg-forma-panel">
          <div className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 text-center sm:py-24">
            <Reveal>
              <h2 className="font-display text-3xl text-balance text-forma-paper sm:text-4xl">
                Есть идея? Давайте придадим ей форму.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-forma-body">
                Расскажите о задаче — разберём направление, объём и формат.
              </p>
              <a
                href="/contacts"
                className="mt-10 inline-block rounded-full bg-forma-accent px-8 py-4 text-sm font-semibold text-forma-ink transition-opacity hover:opacity-90"
              >
                Обсудить проект
              </a>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
