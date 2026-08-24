import type { Certificate } from '../types'

/**
 * Сертификаты.
 * Не добавляйте вымышленные курсы.
 * Чтобы добавить сертификат: положите файл в public/images/certificates/
 * и заполните поля ниже.
 */
export const certificates: Certificate[] = [
  {
    id: 'c1',
    image: 'images/certificates/gpt-agents-ai-bots.png',
    courseName: 'GPT-агенты и AI-боты',
    organization: 'Школа SMM и нейросетей',
    year: '2026',
  },
]

export const certificatesIntro =
  'Прохожу обучение и развиваю навыки в работе с нейросетями, визуальным контентом и современной разработкой. Здесь — подтверждённые сертификаты.'
