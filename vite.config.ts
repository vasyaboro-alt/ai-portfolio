import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Сборка публикуется в папку docs/ на ветке main.
 * Пока в GitHub Pages выбран Folder = / (root), сайт открывается как:
 *   https://vasyaboro-alt.github.io/ai-portfolio/docs/
 * Локально (`npm run dev`) base = '/'.
 */
const pagesBase = '/ai-portfolio/docs/'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? pagesBase : '/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
}))
