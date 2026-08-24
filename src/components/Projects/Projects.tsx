import { useState } from 'react'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import { projects } from '../../data/projects'
import type { Project } from '../../types'
import { assetUrl } from '../../utils'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { PlaceholderMedia } from '../ui/PlaceholderMedia'
import './Projects.css'

const statusLabel: Record<Project['status'], string> = {
  ready: 'Готовый проект',
  'in-progress': 'В разработке',
}

export function Projects() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section
      id="projects"
      className={`section projects reveal ${visible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Портфолио продуктов</p>
          <h2 className="section__title">Мои проекты</h2>
          <p className="section__subtitle">
            Рабочие цифровые продукты, созданные в процессе обучения и практики
            вайбкодинга
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card glass">
              <div className="project-card__media">
                {project.image ? (
                  <img
                    src={assetUrl(project.image)}
                    alt={`Скриншот проекта ${project.title}`}
                    loading="lazy"
                  />
                ) : (
                  <PlaceholderMedia
                    label={`Скриншот: ${project.title}`}
                    aspect="video"
                  />
                )}
                <span
                  className={`project-card__status project-card__status--${project.status}`}
                >
                  {statusLabel[project.status]}
                </span>
              </div>

              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <ul className="project-card__tech" aria-label="Технологии">
                  {project.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-card__actions">
                  <Button
                    variant="accent"
                    onClick={() => setSelected(project)}
                  >
                    Подробнее
                  </Button>
                  {project.liveUrl ? (
                    <Button
                      variant="secondary"
                      asLink
                      href={project.liveUrl}
                      external
                    >
                      <ExternalLink size={16} aria-hidden />
                      Открыть проект
                    </Button>
                  ) : null}
                  {project.githubUrl ? (
                    <Button
                      variant="ghost"
                      asLink
                      href={project.githubUrl}
                      external
                    >
                      <FolderGit2 size={16} aria-hidden />
                      GitHub
                    </Button>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.title ?? 'Проект'}
      >
        {selected ? (
          <div className="project-details">
            <p className="project-details__status">
              {statusLabel[selected.status]}
            </p>
            <p>{selected.details ?? selected.description}</p>

            {selected.features.length > 0 ? (
              <>
                <h3>Возможности</h3>
                <ul>
                  {selected.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </>
            ) : null}

            <h3>Технологии</h3>
            <ul className="project-details__tech">
              {selected.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="project-details__actions">
              {selected.liveUrl ? (
                <Button asLink href={selected.liveUrl} external>
                  Открыть проект
                </Button>
              ) : null}
              {selected.githubUrl ? (
                <Button
                  variant="secondary"
                  asLink
                  href={selected.githubUrl}
                  external
                >
                  GitHub
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
