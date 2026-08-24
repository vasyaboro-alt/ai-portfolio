import {
  AppWindow,
  Bot,
  Camera,
  Image,
  LayoutTemplate,
  Rocket,
  Smartphone,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { services } from '../../data/services'
import { useReveal } from '../../hooks/useReveal'
import './Services.css'

const iconMap: Record<string, LucideIcon> = {
  image: Image,
  camera: Camera,
  video: Video,
  layout: LayoutTemplate,
  app: AppWindow,
  smartphone: Smartphone,
  rocket: Rocket,
  bot: Bot,
}

export function Services() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="services"
      className={`section services reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Услуги</p>
          <h2 className="section__title">Чем могу помочь</h2>
          <p className="section__subtitle">
            От визуального AI-контента до рабочих цифровых продуктов.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Rocket
            return (
              <article key={service.id} className="service-card glass">
                <div className="service-card__icon" aria-hidden>
                  <Icon size={22} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                {service.price ? (
                  <p className="service-card__price">{service.price}</p>
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
