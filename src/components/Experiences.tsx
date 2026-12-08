import { experiences } from '../data/experiences'
import { BriefcaseIcon } from './icons'
import SectionTitle from './SectionTitle'

export default function Experiences() {
  return (
    <section id="parcours" aria-labelledby="experiences-title">
      <SectionTitle id="experiences-title" icon={<BriefcaseIcon />}>
        Expériences
      </SectionTitle>

      <div className="card px-[18px] py-6 md:p-10">
        <ol>
          {experiences.map((xp, i) => {
            const isLast = i === experiences.length - 1
            return (
              <li
                key={`${xp.company}-${xp.dates}`}
                className={`grid grid-cols-[18px_1fr] gap-x-4 md:grid-cols-[190px_18px_1fr] md:gap-x-6 ${
                  isLast ? '' : 'pb-10'
                }`}
              >
                {/* Colonne gauche (desktop) : date + technos */}
                <div className="hidden md:block">
                  <p className="text-sm font-semibold text-accent">{xp.dates}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies utilisées">
                    {xp.technos.map((tech) => (
                      <li key={tech} className="badge px-2.5 py-0.5 text-xs">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Frise : point + ligne vers l'item suivant */}
                <div className="relative" aria-hidden="true">
                  <span
                    className={`absolute top-1 left-0 size-[18px] rounded-full border-2 border-accent ${
                      i === 0 ? 'bg-accent' : 'bg-card'
                    }`}
                  />
                  {!isLast && (
                    <span className="absolute top-[26px] -bottom-1 left-2 w-0.5 rounded-full bg-line" />
                  )}
                </div>

                {/* Contenu */}
                <div>
                  <p className="mb-3 text-sm font-semibold text-accent md:hidden">{xp.dates}</p>
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
                        xp.whiteBgInDark ? 'dark:bg-white dark:p-1.5' : ''
                      }`}
                    >
                      <img
                        src={xp.logo}
                        alt={`Logo ${xp.company}`}
                        width={48}
                        height={48}
                        loading="lazy"
                        className="size-full rounded-[inherit] object-contain"
                      />
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug font-bold">
                        {xp.role} · {xp.company}
                      </h3>
                      <p className="text-sm text-ink-sub dark:font-semibold">
                        {xp.contract} · {xp.city}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 leading-relaxed text-ink-soft">{xp.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
