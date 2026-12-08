import { projects } from '../data/projects'
import { CodeIcon } from './icons'
import SectionTitle from './SectionTitle'

export default function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-title">
      <SectionTitle id="projets-title" icon={<CodeIcon />}>
        Projets perso
      </SectionTitle>
      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="card grid overflow-hidden md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
          >
            <div className="m-[18px] mb-0 self-center rounded-[20px] bg-frame p-[14px] md:m-6">
              <img
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-[10px]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-12 md:pl-6">
              <h3 className="font-display text-2xl font-bold md:text-[28px]">{project.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies utilisées">
                {project.technos.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 text-[13px] font-medium"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-accent"
              >
                Voir le projet<span className="sr-only"> {project.title} (nouvel onglet)</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
