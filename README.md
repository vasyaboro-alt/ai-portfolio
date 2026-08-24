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

Сайт для Pages лежит в папке `docs/` (готовая сборка Vite).

1. В `vite.config.ts` указано имя репозитория: `repoName = 'ai-portfolio'`.
2. Соберите и обновите `docs/`:
   ```bash
   npx vite build
   # скопируйте содержимое dist/ в docs/ и добавьте файл docs/.nojekyll
   ```
3. В настройках репозитория: **Settings → Pages**:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/docs`  ← важно, не `/ (root)`
4. Сайт: `https://vasyaboro-alt.github.io/ai-portfolio/`

Если оставить Folder = `/ (root)`, GitHub отдаст исходный `index.html` и страница будет белой.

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
