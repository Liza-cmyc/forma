import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404 — страница не найдена",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-6xl text-forma-red">404</p>
      <h1 className="mt-6 font-display text-3xl text-forma-paper sm:text-4xl">
        Эта часть света ещё не снята
      </h1>
      <p className="mt-6 max-w-md text-forma-body">
        Запрашиваемая страница не существует. Вернитесь на главную — там новая
        визуальная история ещё создаётся.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-forma-accent px-7 py-3.5 text-sm font-semibold text-forma-ink"
        >
          На главную
        </Link>
        <Link
          href="/projects/redline"
          className="rounded-full border border-forma-line px-7 py-3.5 text-sm font-semibold text-forma-paper transition-colors hover:border-forma-accent hover:text-forma-accent"
        >
          К проекту REDLINE
        </Link>
      </div>
    </main>
  );
}
