import type { GalleryCategory, GalleryItem } from '../types'

/**
 * Галерея AI-изображений.
 * Чтобы добавить работу: положите файл в public/images/gallery/
 * и укажите путь, например: image: 'images/gallery/work-01.jpg'
 * (без ведущего слэша — совместимо с GitHub Pages base).
 */
export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'neuro', label: 'Нейрофотосессии' },
  { id: 'portraits', label: 'Портреты' },
  { id: 'ads', label: 'Рекламные изображения' },
  { id: 'art', label: 'Арт' },
  { id: 'other', label: 'Другие работы' },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    image: 'images/gallery/neuro-01.png',
    title: 'Нейрофотосессия — ночной город',
    description:
      'Кинематографичный образ в дождевом городе: нейрофотосессия с акцентом на свет, отражения и атмосферу.',
    category: 'neuro',
    alt: 'Нейрофотосессия: девушка в чёрном плаще на фоне ночного футуристичного города',
  },
  {
    id: 'g2',
    image: 'images/gallery/portrait-01.png',
    title: 'Портрет — тёплый свет',
    description:
      'Крупный портрет с естественной текстурой кожи и драматичным боковым освещением.',
    category: 'portraits',
    alt: 'Портрет девушки с веснушками и тёплым боковым светом',
  },
  {
    id: 'g3',
    image: 'images/gallery/ad-01.png',
    title: 'Рекламный креатив — Lumen Noir',
    description:
      'Рекламный визуал парфюма: тёмный стеклянный флакон, брызги воды и премиальная драматургия кадра.',
    category: 'ads',
    alt: 'Рекламный креатив парфюма Lumen Noir с брызгами воды',
  },
  {
    id: 'g4',
    image: 'images/gallery/art-01.png',
    title: 'Арт — золотые трещины',
    description:
      'Сюрреалистичный арт-портрет в духе кинцуги: фарфор, перья и золотые прожилки.',
    category: 'art',
    alt: 'Арт-портрет с золотыми трещинами в стиле кинцуги',
  },
  {
    id: 'g5',
    image: 'images/gallery/predators-01.png',
    title: 'Хищные животные — чёрная пантера',
    description:
      'Крупный план пантеры с каплями воды и контрастным взглядом — арт для серии «Хищные животные».',
    category: 'art',
    alt: 'Арт: чёрная пантера крупным планом с каплями воды',
  },
  {
    id: 'g6',
    image: 'images/gallery/neuro-02.png',
    title: 'Нейрофотосессия — киберпанк',
    description:
      'Второй кадр нейрофотосессии: глянцевый плащ, мокрые улицы и холодный синий свет мегаполиса.',
    category: 'neuro',
    alt: 'Нейрофотосессия: девушка в глянцевом плаще на мокрых улицах футуристичного города',
  },
]
