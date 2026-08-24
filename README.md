# AI Portfolio

Современный сайт-визитка и портфолио AI-специалиста / вайбкодера.
Стек: React, TypeScript, Vite, CSS, Lucide React.
Публикация: статический билд через GitHub Pages.

## Установка зависимостей

```bash
npm install
```

## Локальный запуск

```bash
npm run dev
```

Откройте адрес из терминала (обычно `http://localhost:5173`).

## Production-сборка

```bash
npm run build
```

Проверка собранного сайта локально:

```bash
npm run preview
```

## TypeScript-проверка

```bash
npx tsc -b
```

## Где менять `base` перед GitHub Pages

Файл: `vite.config.ts`

1. Укажите имя репозитория в переменной `repoName`.
2. Либо задайте `base` напрямую, например: `base: '/ai-portfolio/'`.

Если репозиторий называется `username.github.io` или используется кастомный домен в корне — оставьте `base: '/'`.

## Публикация через GitHub Pages

1. Создайте репозиторий на GitHub и запушьте проект.
2. В `vite.config.ts` укажите имя репозитория (`repoName` / `base`).
3. В настройках репозитория: **Settings → Pages → Source → GitHub Actions**.
4. Workflow уже лежит в `.github/workflows/deploy.yml`.
5. После `git push` в ветку `main` сайт соберётся и опубликуется автоматически.

## Где добавлять контент

| Что добавить | Файл |
| --- | --- |
| Изображения галереи | `src/data/gallery.ts` + `public/images/gallery/` |
| Сертификаты | `src/data/certificates.ts` + `public/images/certificates/` |
| Проекты | `src/data/projects.ts` + `public/images/projects/` |
| Услуги | `src/data/services.ts` |
| Контакты | `src/data/contacts.ts` |

Пути к изображениям указывайте без ведущего слэша, например:
`images/gallery/work-01.jpg` — так корректно работает с Vite `base` на GitHub Pages.

## Структура

```text
src/
├── components/
├── data/
├── hooks/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```
