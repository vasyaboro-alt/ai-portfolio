import { workSteps } from '../../data/skills'
import { useReveal } from '../../hooks/useReveal'
import './WorkProcess.css'

export function WorkProcess() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="process"
      className={`section process reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Процесс</p>
          <h2 className="section__title">Как я работаю</h2>
          <p className="section__subtitle">
            Понятный путь от идеи до готового результата.
          </p>
        </div>

        <ol className="process__list">
          {workSteps.map((step) => (
            <li key={step.step} className="process-step glass">
              <span className="process-step__num" aria-hidden>
                {String(step.step).padStart(2, '0')}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
