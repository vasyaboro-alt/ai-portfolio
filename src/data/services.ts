import type { Service } from '../types'

/**
 * Услуги.
 * Цены пока не указываются — поле price можно добавить позже.
 */
export const services: Service[] = [
  {
    id: 'ai-images',
    title: 'Создание AI-изображений',
    description: 'Визуальный контент, рекламные креативы и уникальные изображения.',
    icon: 'image',
  },
  {
    id: 'neuro-sessions',
    title: 'Нейрофотосессии',
    description: 'Создание персональных визуальных образов с помощью нейросетей.',
    icon: 'camera',
  },
  {
    id: 'ai-video',
    title: 'AI-видео',
    description: 'Создание короткого визуального видеоконтента.',
    icon: 'video',
  },
  {
    id: 'websites',
    title: 'Создание сайтов',
    description: 'Современные сайты-визитки и лендинги.',
    icon: 'layout',
  },
  {
    id: 'web-apps',
    title: 'Веб-приложения',
    description: 'Создание простых и функциональных цифровых продуктов.',
    icon: 'app',
  },
  {
    id: 'mobile-apps',
    title: 'Создание мобильных приложений',
    description: 'Разработка мобильных приложений под задачи пользователя.',
    icon: 'smartphone',
  },
  {
    id: 'mvp',
    title: 'MVP',
    description: 'Быстрое создание работающего прототипа для проверки идеи.',
    icon: 'rocket',
  },
  {
    id: 'bots',
    title: 'Telegram-боты и автоматизация',
    description: 'Создание ботов и автоматизация повторяющихся задач.',
    icon: 'bot',
  },
]
