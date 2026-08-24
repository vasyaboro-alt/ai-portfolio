import { useState } from 'react'
import { Award, X, ZoomIn } from 'lucide-react'
import { certificates, certificatesIntro } from '../../data/certificates'
import type { Certificate } from '../../types'
import { assetUrl } from '../../utils'
import { useBodyScrollLock, useEscapeKey, useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { PlaceholderMedia } from '../ui/PlaceholderMedia'
import './Certificates.css'

export function Certificates() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [open, setOpen] = useState(false)
  const [viewer, setViewer] = useState<Certificate | null>(null)

  const listOpen = open && viewer === null
  useBodyScrollLock(open || viewer !== null)
  useEscapeKey(() => {
    if (viewer) setViewer(null)
    else setOpen(false)
  }, open || viewer !== null)

  const closeAll = () => {
    setViewer(null)
    setOpen(false)
  }

  return (
    <section
      id="certificates"
      className={`section certificates reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="certificates__banner glass">
          <div className="certificates__icon" aria-hidden>
            <Award size={28} />
          </div>
          <div className="certificates__copy">
            <p className="section__eyebrow">Обучение</p>
            <h2 className="section__title">Мои сертификаты</h2>
            <p className="section__subtitle">{certificatesIntro}</p>
            <Button className="certificates__cta" onClick={() => setOpen(true)}>
              Смотреть сертификаты
            </Button>
          </div>
        </div>
      </div>

      <Modal
        open={listOpen}
        onClose={closeAll}
        title="Сертификаты"
        wide
      >
        <div className="certificates__grid">
          {certificates.map((cert) => {
            const canZoom = Boolean(cert.image)
            const content = (
              <>
                <div className="cert-card__media">
                  {cert.image ? (
                    <img
                      src={assetUrl(cert.image)}
                      alt={`${cert.courseName} — ${cert.organization}`}
                      loading="lazy"
                    />
                  ) : (
                    <PlaceholderMedia
                      label="Место для сертификата"
                      aspect="video"
                    />
                  )}
                  {canZoom ? (
                    <span className="cert-card__zoom" aria-hidden>
                      <ZoomIn size={18} />
                      Увеличить
                    </span>
                  ) : null}
                </div>
                <h3>{cert.courseName}</h3>
                <p className="cert-card__org">{cert.organization}</p>
                <p className="cert-card__year">{cert.year}</p>
              </>
            )

            if (!canZoom) {
              return (
                <article key={cert.id} className="cert-card">
                  {content}
                </article>
              )
            }

            return (
              <button
                key={cert.id}
                type="button"
                className="cert-card cert-card--button"
                onClick={() => setViewer(cert)}
                aria-label={`Открыть сертификат: ${cert.courseName}`}
              >
                {content}
              </button>
            )
          })}
        </div>
      </Modal>

      {viewer?.image ? (
        <div className="cert-lightbox" role="presentation">
          <button
            type="button"
            className="cert-lightbox__backdrop"
            aria-label="Закрыть просмотр"
            onClick={() => setViewer(null)}
          />
          <div
            className="cert-lightbox__panel"
            role="dialog"
            aria-modal="true"
            aria-label={viewer.courseName}
          >
            <button
              type="button"
              className="cert-lightbox__close"
              onClick={() => setViewer(null)}
              aria-label="Закрыть"
            >
              <X size={20} aria-hidden />
            </button>

            <div className="cert-lightbox__media">
              <img
                src={assetUrl(viewer.image)}
                alt={`${viewer.courseName} — ${viewer.organization}`}
              />
            </div>

            <div className="cert-lightbox__info">
              <h3>{viewer.courseName}</h3>
              <p>
                {viewer.organization} · {viewer.year}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
