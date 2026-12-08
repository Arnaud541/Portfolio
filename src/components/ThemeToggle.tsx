import type { Theme } from '../hooks/useTheme'
import { MoonIcon, SunIcon } from './icons'

type Props = { theme: Theme; onToggle: () => void }

export default function ThemeToggle({ theme, onToggle }: Props) {
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}
      title={dark ? 'Thème clair' : 'Thème sombre'}
      className="inline-flex size-11 items-center justify-center rounded-full border border-card-border bg-card text-ink transition-colors hover:text-accent"
    >
      {dark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
    </button>
  )
}
