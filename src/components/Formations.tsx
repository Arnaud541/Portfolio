import { formations } from '../data/formations'
import { CapIcon } from './icons'
import SectionTitle from './SectionTitle'

export default function Formations() {
  return (
    <section aria-labelledby="formations-title">
      <SectionTitle id="formations-title" icon={<CapIcon />}>
        Formations
      </SectionTitle>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {formations.map((f) => (
          <li key={f.diploma} className="card p-6">
            <p className="text-sm font-semibold text-accent">{f.dates}</p>
            <h3 className="mt-2 text-lg leading-snug font-bold">{f.diploma}</h3>
            <p className="mt-1 text-ink-soft">{f.school}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
