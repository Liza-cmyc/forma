import { episodes } from "@/data/episodes";

const instagramBase = "https://www.instagram.com/redline.universe/";

export function ReelCarousel() {
  const reels = episodes
    .filter((episode) => episode.status === "published")
    .sort((a, b) => Number(a.number) - Number(b.number));

  return (
    <div className="relative">
      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reels.map((episode) => {
          const href = episode.reelUrl ?? instagramBase;

          return (
            <a
              key={episode.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-start shrink-0 w-full max-w-sm rounded-3xl border border-forma-line bg-forma-card p-6 transition-colors hover:border-forma-accent"
            >
              <span className="rounded-full border border-forma-line px-3 py-1 text-xs font-medium uppercase tracking-wider text-forma-body">
                Серия {episode.number}
              </span>
              <h3 className="mt-4 font-display text-2xl text-balance text-forma-paper">
                {episode.title ?? `Серия ${episode.number}`}
              </h3>
              <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-forma-body">
                {episode.duration ? <div>Длительность: {episode.duration}</div> : null}
                {episode.format ? <div>Формат: {episode.format}</div> : null}
              </dl>
              <span className="mt-6 inline-block text-sm font-semibold text-forma-accent">
                Смотреть в Instagram →
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
