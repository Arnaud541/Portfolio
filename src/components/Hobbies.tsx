import type { ComponentType } from 'react'
import { HeartIcon } from './icons'
import { BurgerIllustration, PowerliftingIllustration } from './illustrations'
import SectionTitle from './SectionTitle'

const hobbies: { title: string; text: string; Illustration: ComponentType<{ className?: string }> }[] = [
  {
    title: 'Powerlifting',
    text: "Squat, développé couché, soulevé de terre : j'aime suivre ma progression séance après séance.",
    Illustration: PowerliftingIllustration,
  },
  {
    title: 'La bonne cuisine',
    text: "Tester de nouvelles adresses et noter nos restos préférés. C'est d'ailleurs ce qui a donné naissance à Nos Restos.",
    Illustration: BurgerIllustration,
  },
]

export default function Hobbies() {
  return (
    <section aria-labelledby="loisirs-title" className="mt-8">
      <SectionTitle id="loisirs-title" icon={<HeartIcon />}>
        En dehors du code
      </SectionTitle>
      <ul className="grid gap-5 md:grid-cols-2">
        {hobbies.map(({ title, text, Illustration }) => (
          <li key={title} className="card flex items-center gap-5 p-6 md:gap-6 md:p-8">
            <Illustration className="size-20 shrink-0 md:size-[104px]" />
            <div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
