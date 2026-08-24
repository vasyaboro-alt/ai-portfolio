import {
  Clapperboard,
  Code2,
  Monitor,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { skills } from '../../data/skills'
import { useReveal } from '../../hooks/useReveal'
import './Skills.css'

const iconMap: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  clapperboard: Clapperboard,
  code: Code2,
  monitor: Monitor,
  zap: Zap,
  workflow: Workflow,
}

export function Skills() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="skills"
      className={`section skills reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Направления</p>
          <h2 className="section__title">Навыки и направления</h2>
          <p className="section__subtitle">
            Фокус на визуальном AI-контенте и рабочих цифровых продуктах.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon] ?? Sparkles
            return (
              <article key={skill.id} className="skill-card glass">
                <div className="skill-card__icon" aria-hidden>
                  <Icon size={22} />
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
