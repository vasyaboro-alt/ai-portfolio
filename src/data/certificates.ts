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
    image: null, // ← заменить: 'images/certificates/cert-01.jpg'
    courseName: 'Место для названия курса',
    organization: 'Место для организации',
    year: '—',
  },
  {
    id: 'c2',
    image: null,
    courseName: 'Место для названия курса',
    organization: 'Место для организации',
    year: '—',
  },
  {
    id: 'c3',
    image: null,
    courseName: 'Место для названия курса',
    organization: 'Место для организации',
    year: '—',
  },
]

export const certificatesIntro =
  'Прохожу обучение и развиваю навыки в работе с нейросетями, визуальным контентом и современной разработкой. Здесь будут размещены подтверждённые сертификаты.'
