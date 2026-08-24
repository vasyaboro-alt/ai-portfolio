export type GalleryCategory =
  | 'all'
  | 'neuro'
  | 'portraits'
  | 'ads'
  | 'art'
  | 'other'

export interface GalleryItem {
  id: string
  /** Путь к изображению или null для placeholder */
  image: string | null
  title: string
  description: string
  category: Exclude<GalleryCategory, 'all'>
  alt: string
}

export interface Certificate {
  id: string
  /** Путь к изображению сертификата или null для placeholder */
  image: string | null
  courseName: string
  organization: string
  year: string
}

export type ProjectStatus = 'ready' | 'in-progress'

export interface Project {
  id: string
  title: string
  description: string
  features: string[]
  technologies: string[]
  status: ProjectStatus
  /** Путь к скриншоту или null для placeholder */
  image: string | null
  liveUrl?: string
  githubUrl?: string
  details?: string
}

export interface Service {
  id: string
  title: string
  description: string
  /** Опционально — можно добавить позже */
  price?: string
  icon: string
}

export interface ContactConfig {
  telegramUrl: string
  /** Ссылка на Telegram-канал (отдельно от личных сообщений) */
  telegramChannelUrl: string
  telegramChannelLabel: string
  vkUrl: string
  email: string
  siteName: string
  tagline: string
}

export interface Skill {
  id: string
  title: string
  description: string
  icon: string
}

export interface NavItem {
  id: string
  label: string
  href: string
}
