import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { galleryCategories, galleryItems } from '../../data/gallery'
import type { GalleryCategory, GalleryItem } from '../../types'
import { assetUrl } from '../../utils'
import { useBodyScrollLock, useEscapeKey, useReveal } from '../../hooks/useReveal'
import { PlaceholderMedia } from '../ui/PlaceholderMedia'
import './Gallery.css'

export function Gallery() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [category, setCategory] = useState<GalleryCategory>('all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filtered = useMemo(() => {
    if (category === 'all') return galleryItems
    return galleryItems.filter((item) => item.category === category)
  }, [category])

  const activeItem = activeIndex === null ? null : filtered[activeIndex] ?? null
  const lightboxOpen = activeItem !== null

  useBodyScrollLock(lightboxOpen)
  useEscapeKey(() => setActiveIndex(null), lightboxOpen)

  const openItem = (item: GalleryItem) => {
    const index = filtered.findIndex((entry) => entry.id === item.id)
    setActiveIndex(index >= 0 ? index : null)
  }

  const showPrev = () => {
    if (activeIndex === null || filtered.length === 0) return
    setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
  }

  const showNext = () => {
    if (activeIndex === null || filtered.length === 0) return
    setActiveIndex((activeIndex + 1) % filtered.length)
  }

  return (
    <section
      id="gallery"
      className={`section gallery reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Портфолио визуала</p>
          <h2 className="section__title">Мои изображения</h2>
          <p className="section__subtitle">
            Работы, созданные с использованием нейросетей
          </p>
        </div>

        <div className="gallery__filters" role="tablist" aria-label="Категории изображений">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`gallery__filter ${category === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gallery-card"
              onClick={() => openItem(item)}
              aria-label={`Открыть: ${item.title}`}
            >
              <div className="gallery-card__media">
                {item.image ? (
                  <img
                    src={assetUrl(item.image)}
                    alt={item.alt}
                    loading="lazy"
                  />
                ) : (
                  <PlaceholderMedia
                    label="Место для изображения"
                    aspect="square"
                  />
                )}
              </div>
              <div className="gallery-card__meta">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="lightbox" role="presentation">
          <button
            type="button"
            className="lightbox__backdrop"
            aria-label="Закрыть просмотр"
            onClick={() => setActiveIndex(null)}
          />
          <div
            className="lightbox__panel"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setActiveIndex(null)}
              aria-label="Закрыть"
            >
              <X size={20} aria-hidden />
            </button>

            <div className="lightbox__media">
              {activeItem.image ? (
                <img
                  src={assetUrl(activeItem.image)}
                  alt={activeItem.alt}
                />
              ) : (
                <PlaceholderMedia
                  label="Placeholder — замените на реальное изображение"
                  aspect="video"
                />
              )}
            </div>

            <div className="lightbox__info">
              <h3>{activeItem.title}</h3>
              <p>{activeItem.description}</p>
            </div>

            <div className="lightbox__nav">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Предыдущее изображение"
              >
                <ChevronLeft size={20} aria-hidden />
              </button>
              <span>
                {(activeIndex ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                aria-label="Следующее изображение"
              >
                <ChevronRight size={20} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
