import { site } from "@/data/site";
import { asset } from "@/lib/base-path";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-forma-line bg-forma-panel">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg tracking-[0.2em] text-forma-paper">ФОРМА</p>
          <p className="mt-3 max-w-sm text-sm text-forma-body">
            {site.tagline}
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-2" aria-label="Навигация в подвале">
          <a href={asset("/")} className="text-sm text-forma-body transition-colors hover:text-forma-paper">Главная</a>
          <a href={asset("/projects/redline")} className="text-sm text-forma-body transition-colors hover:text-forma-paper">Проекты</a>
          <a href={asset("/contacts")} className="text-sm text-forma-body transition-colors hover:text-forma-paper">Контакт</a>
        </nav>
        <p className="text-sm text-forma-body">© {year} {site.name}</p>
      </div>
    </footer>
  );
}
