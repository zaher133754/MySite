# stic1337 — создание и продвижение сайтов

Одностраничное портфолио на Next.js App Router, React, TypeScript и Tailwind CSS.

## Локальный запуск

Нужен Node.js 20.9 или новее.

```sh
npm ci
npm run dev
```

Сайт открывается по адресу [localhost:3000](http://localhost:3000).

## Сборка

Перед публикацией скопируйте `.env.example` в `.env.local` и укажите реальный HTTPS-адрес в `SITE_URL`. Из него формируются canonical, Open Graph, ссылки Schema.org и Sitemap. Пока адрес не задан, в метатегах и `robots.txt` задан запрет на индексацию.

```sh
npm run build
npm start
```

Главная страница находится в `src/app/page.tsx`, её компоненты — в `src/components`, контакты и данные проекта — в `src/lib/site.ts`. Для будущих страниц App Router использует папки с понятными URL, например `src/app/seo-audit/page.tsx` для `/seo-audit`. Обработчик будущего API можно добавить в `src/app/api/seo-audit/route.ts`.

Анимация супергероя находится в `src/components/hero-figure.tsx`. GSAP Observer запускает полёт один раз, когда пользователь прокручивает колесо вниз или проводит пальцем вверх. При включённом `prefers-reduced-motion` герой исчезает сразу после жеста.
