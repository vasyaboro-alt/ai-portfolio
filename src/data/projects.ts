import type { Project } from '../types'

/**
 * Проекты портфолио.
 * Добавление нового проекта — новый объект в массиве.
 * Скриншоты: public/images/projects/
 * Пример: image: 'images/projects/habits.jpg'
 *
 * Проект «Фриланс-Штурман» пока не добавлять в публичное портфолио.
 */
export const projects: Project[] = [
  {
    id: 'habits-tracker',
    title: 'Трекер привычек',
    description:
      'Готовое приложение для отслеживания и формирования привычек.',
    features: [
      'Отслеживание привычек',
      'Формирование устойчивых практик',
    ],
    technologies: ['React', 'TypeScript'],
    status: 'ready',
    image: null, // ← заменить: 'images/projects/habits-tracker.jpg'
    // liveUrl: 'https://...',
    // githubUrl: 'https://github.com/...',
    details:
      'Цифровой продукт для работы с привычками. Описание возможностей можно уточнить после добавления скриншотов и финального списка функций.',
  },
  {
    id: 'pdf-guide-creator',
    title: 'PDF Guide Creator',
    description: 'Готовое приложение для создания PDF-гайдов.',
    features: [
      'Текст обложки и гайда',
      'Загрузка фона и логотипов',
      'Превью страниц',
      'Сохранение и печать PDF',
    ],
    technologies: ['JavaScript'],
    status: 'ready',
    image: 'images/projects/pdf-guide.png',
    details:
      'Приложение для создания PDF-гайдов: настройка обложки, загрузка изображений и логотипов, превью и экспорт в PDF.',
  },
  {
    id: 'mental-fitness',
    title: 'Ментальный фитнесс',
    description: 'Готовый цифровой проект «Ментальный фитнесс».',
    features: ['Цифровой продукт', 'Практическая направленность'],
    technologies: ['Web'],
    status: 'ready',
    image: null,
    details:
      'Готовый проект. Подробности о возможностях и технологиях можно добавить в этот файл данных.',
  },
  {
    id: 'multiplication-island',
    title: 'Остров умножения',
    description: 'Обучающая игра для изучения таблицы умножения.',
    features: [
      'Игровые задания',
      'Таблицы умножения от ×2 до ×10',
      'Профили игроков',
      'Сохранение прогресса',
      'Система разблокировки новых уровней',
      'Защита от случайного угадывания',
      'Адаптивный игровой интерфейс',
    ],
    technologies: ['React', 'TypeScript'],
    status: 'in-progress',
    image: null,
    details:
      'Обучающая игра в разработке. Статус можно изменить в этом файле данных (поле status).',
  },
]
