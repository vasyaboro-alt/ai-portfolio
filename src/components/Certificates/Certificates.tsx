import { useState } from 'react'
import { Award } from 'lucide-react'
import { certificates, certificatesIntro } from '../../data/certificates'
import { assetUrl } from '../../utils'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { PlaceholderMedia } from '../ui/PlaceholderMedia'
import './Certificates.css'

export function Certificates() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [open, setOpen] = useState(false)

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
        open={open}
        onClose={() => setOpen(false)}
        title="Сертификаты"
        wide
      >
        <div className="certificates__grid">
          {certificates.map((cert) => (
            <article key={cert.id} className="cert-card">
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
              </div>
              <h3>{cert.courseName}</h3>
              <p className="cert-card__org">{cert.organization}</p>
              <p className="cert-card__year">{cert.year}</p>
            </article>
          ))}
        </div>
      </Modal>
    </section>
  )
}
