import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * GitHub Pages base path
 * ---------------------------------------------------------------------------
 * Имя репозитория нужно только для production-сборки (GitHub Pages).
 * Локально (`npm run dev`) сайт открывается с корня: http://127.0.0.1:5173/
 */
const repoName = 'ai-portfolio'

export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' && repoName ? `/${repoName}/` : '/',
}))
