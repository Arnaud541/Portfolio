import type { CSSProperties } from 'react'
import { skillGroups } from '../data/skills'
import { DatabaseIcon, LayersIcon } from './icons'
import SectionTitle from './SectionTitle'

// Couleur de la marque à ~35 % d'opacité pour l'ombre au survol.
const shadow = (hex: string) => `${hex}59`

export default function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title">
      <SectionTitle id="competences-title" icon={<LayersIcon />}>
        Compétences
      </SectionTitle>
      <div className="card flex flex-col gap-8 px-[18px] py-6 md:p-10">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-[17px] font-semibold text-accent">{group.title}</h3>
            <ul className="grid grid-cols-4 gap-y-4 md:flex md:flex-wrap md:gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group flex flex-col items-center gap-2 text-center md:w-24"
                  style={
                    {
                      '--logo-shadow': shadow(skill.color),
                      '--logo-shadow-dark': shadow(skill.logoDark ? '#FFFFFF' : skill.color),
                    } as CSSProperties
                  }
                >
                  <span className="skill-logo flex size-[38px] items-center justify-center md:size-12">
                    {skill.logo ? (
                      <>
                        <img
                          src={skill.logo}
                          alt=""
                          width={48}
                          height={48}
                          loading="lazy"
                          className={`size-full object-contain ${skill.logoDark ? 'dark:hidden' : ''}`}
                        />
                        {skill.logoDark && (
                          <img
                            src={skill.logoDark}
                            alt=""
                            width={48}
                            height={48}
                            loading="lazy"
                            className="hidden size-full object-contain dark:block"
                          />
                        )}
                      </>
                    ) : (
                      <DatabaseIcon size={40} className="size-full text-accent" />
                    )}
                  </span>
                  <span className="text-xs font-medium md:text-[13px]">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
