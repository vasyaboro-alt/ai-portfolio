import { aboutPoints } from '../../data/skills'
import { useReveal } from '../../hooks/useReveal'
import './About.css'

export function About() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="about"
      className={`section about reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Обо мне</p>
          <h2 className="section__title">Кто я</h2>
        </div>

        <div className="about__grid">
          <div className="about__intro glass">
            <h3 className="about__role">AI-специалист и вайбкодер</h3>
            <p>
              Создаю визуальный контент с помощью нейросетей и разрабатываю
              цифровые проекты с использованием современных AI-инструментов.
            </p>
          </div>

          <div className="about__list glass">
            <h3 className="about__list-title">Чем занимаюсь</h3>
            <ul>
              {aboutPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
