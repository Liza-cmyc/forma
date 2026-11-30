import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Контакт — ФОРМА",
  description: "Обсудить визуальный проект студии ФОРМА.",
};

export default function ContactsPage() {
  const hasEmail = site.email.length > 0;
  const hasTelegram = site.telegram.length > 0;
  const hasInstagram = site.instagram.length > 0;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex min-h-screen flex-col justify-center">
        <section className="mx-auto w-full max-w-3xl px-6 py-32">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-forma-red">
              Контакт
            </p>
            <h1 className="mt-6 font-display text-5xl text-forma-paper sm:text-6xl">
              Есть идея? Давайте придадим ей форму.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-forma-body">
              Расскажите о задаче и брифе — разберём направление, объём и формат.
              Первый шаг — разговор о визуальной концепции.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-12 rounded-3xl border border-forma-line bg-forma-card p-8">
              {hasEmail ? (
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(
                    "Заявка на визуальный проект — ФОРМА"
                  )}&body=${encodeURIComponent(
                    "Здравствуйте!\n\nОписание проекта:\n\nБриф / ссылки:\n\nЖелаемый формат и объём:\n\n"
                  )}`}
                  className="block rounded-full bg-forma-accent px-7 py-4 text-center text-sm font-semibold text-forma-ink transition-opacity hover:opacity-90"
                >
                  Написать на почту
                </a>
              ) : (
                <p className="text-sm leading-relaxed text-forma-body">
                  Контактный канал уточняется. Зайдите позже — ссылки появятся здесь.
                </p>
              )}
              {hasTelegram ? (
                <a
                  href={`https://t.me/${site.telegram.replace(/^@/, "")}`}
                  className="mt-4 block rounded-full border border-forma-line px-7 py-4 text-center text-sm font-semibold text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
                >
                  Telegram
                </a>
              ) : null}
              {hasInstagram ? (
                <a
                  href={`https://instagram.com/${site.instagram.replace(/^@/, "")}`}
                  className="mt-4 block rounded-full border border-forma-line px-7 py-4 text-center text-sm font-semibold text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
                >
                  Instagram
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-8 text-sm leading-relaxed text-forma-body">
              Форма заявки откроется вместе с рабочим каналом отправки. Сейчас —
              email, Telegram и Instagram. Без фейковых кнопок и декоративных
              несвязанных ссылок.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-10">
              <Link
                href="/projects/redline"
                className="text-sm font-semibold text-forma-accent transition-opacity hover:opacity-80"
              >
                ← К избранному проекту REDLINE
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
