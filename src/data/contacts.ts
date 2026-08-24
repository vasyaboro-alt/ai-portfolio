import type { ContactConfig } from '../types'

/**
 * Контакты и базовые данные портфолио.
 * Заполните реальные ссылки перед публикацией.
 * Пустая строка = кнопка скрыта / неактивна.
 */
export const contacts: ContactConfig = {
  siteName: 'Бородулин Василий',
  tagline: 'AI-специалист и вайбкодер',
  telegramUrl: '', // например: 'https://t.me/username'
  vkUrl: '', // например: 'https://vk.com/username'
  email: '', // например: 'mail@example.com'
}

export const navItems = [
  { id: 'home', label: 'Главная', href: '#home' },
  { id: 'about', label: 'Обо мне', href: '#about' },
  { id: 'gallery', label: 'Изображения', href: '#gallery' },
  { id: 'certificates', label: 'Сертификаты', href: '#certificates' },
  { id: 'projects', label: 'Проекты', href: '#projects' },
  { id: 'services', label: 'Услуги', href: '#services' },
  { id: 'contacts', label: 'Контакты', href: '#contacts' },
] as const
