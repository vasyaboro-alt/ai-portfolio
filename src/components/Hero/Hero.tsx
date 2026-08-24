import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '../ui/Button'
import { scrollToId } from '../../utils'
import './Hero.css'

export function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="section__eyebrow">AI · визуал · продукты</p>
          <h1 className="hero__title">
            Создаю AI-контент и цифровые проекты с помощью нейросетей
          </h1>
          <p className="hero__subtitle">
            Изображения, AI-видео, сайты, веб-приложения, MVP и автоматизация.
          </p>
          <p className="hero__lead">
            Помогаю превращать идеи в визуальный контент и работающие цифровые
            продукты с использованием современных AI-инструментов.
          </p>
          <div className="hero__actions">
            <Button onClick={() => scrollToId('projects')}>
              Смотреть портфолио
              <ArrowRight size={18} aria-hidden />
            </Button>
            <Button variant="secondary" onClick={() => scrollToId('contacts')}>
              <MessageCircle size={18} aria-hidden />
              Связаться со мной
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero-panel">
            <div className="hero-panel__glow" />
            <div className="hero-panel__frame">
              <div className="hero-panel__beam" />
              <div className="hero-panel__mesh" />
              <div className="hero-panel__orbit hero-panel__orbit--a" />
              <div className="hero-panel__orbit hero-panel__orbit--b" />
              <div className="hero-panel__chip hero-panel__chip--1">AI Image</div>
              <div className="hero-panel__chip hero-panel__chip--2">Web MVP</div>
              <div className="hero-panel__chip hero-panel__chip--3">Automation</div>
              <div className="hero-panel__core">
                <span>Design</span>
                <strong>Build</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
