import type { ReactNode } from 'react'

type Props = {
  id: string
  icon: ReactNode
  children: ReactNode
  /** Variante blanche, pour le bloc contact sur fond bordeaux. */
  light?: boolean
}

export default function SectionTitle({ id, icon, children, light = false }: Props) {
  return (
    <div className="mb-6 flex items-center gap-4">
      <span
        aria-hidden="true"
        className={`hidden size-12 shrink-0 items-center justify-center rounded-[14px] md:flex ${
          light ? 'bg-white/15 text-white' : 'bg-badge text-accent'
        }`}
      >
        {icon}
      </span>
      <h2
        id={id}
        className={`font-display text-[28px] leading-tight font-bold tracking-tight md:text-[34px] ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {children}
      </h2>
    </div>
  )
}
