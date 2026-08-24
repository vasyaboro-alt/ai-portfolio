import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages base path
 * ---------------------------------------------------------------------------
 * Перед публикацией через GitHub Pages укажите имя репозитория:
 *
 *   base: '/ИМЯ_РЕПОЗИТОРИЯ/',
 *
 * Пример: если репозиторий называется `ai-portfolio`, то:
 *   base: '/ai-portfolio/',
 *
 * Если сайт публикуется с пользовательского домена или с
 * `username.github.io` (корневой репозиторий), оставьте:
 *   base: '/',
 */
const repoName = '' // ← укажите имя репозитория, например: 'ai-portfolio'

export default defineConfig({
  plugins: [react()],
  base: repoName ? `/${repoName}/` : '/',
})
