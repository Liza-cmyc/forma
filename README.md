# FORMA — сайт креативной студии визуального производства

Сайт студии **ФОРМА** (FORMA). Тёмная, эстетичная, авторская креативная студия.

Бриф и требования: `FORMA_site_brief_for_OpenCode.md`.

## Стек

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- next/font (Unbounded + Manrope, cyrillic + latin)
- React 18

## Команды

```bash
npm run dev     # dev-сервер
npm run build   # production build
npm start       # запуск production-сервера
npm run lint    # ESLint
```

## Страницы

- `/` — главная
- `/projects/redline` — избранный проект REDLINE
- `/contacts` — контакты и обсуждение проекта
- `*` — кастомная 404

## Структура

```text
forma/
  src/
    app/            # страницы, layout, metadata, sitemap, robots
    components/     # site-header, site-footer, hero-visual, reveal, section-heading
    data/           # site, projects, episodes (единый источник контента)
    lib/            # analytics (отключён до решения владельца)
  public/           # og-image.png, favicon
  scripts/          # генерация OG-изображения
```

## Контент

- Проекты: массив `src/data/projects.ts`. Добавлять проект — без переписывания страниц.
- Эпизоды: массив `src/data/episodes.ts`. Поля: статус (`published` / `in-production` / `ready`), даты, длительность, формат, источник, статистика.

## SEO и метаданные

- title / description / OG / Twitter / canonical / robots / sitemap / robots.txt
- `NEXT_PUBLIC_SITE_URL` — базовый URL сайта (по умолчанию `https://forma.studio`)

## Заметки

- Контакты и соцсети хранятся в `src/data/site.ts`. Пустые значения — блоки скрываются, фейковые ссылки не используются.
- Аналитика не подключена — ждёт `NEXT_PUBLIC_GA_MEASUREMENT_ID` и решения владельца.
- OG-изображение генерируется: `node scripts/generate-og.mjs` → `public/og-image.png`.

## Деплой

- Vercel: `vercel deploy` / импорт репозитория.
- Статический экспорт не требуется — проект статический (App Router, static pages).
