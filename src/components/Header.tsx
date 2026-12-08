import { type RefObject, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { contact } from '../data/contact'
import type { Theme } from '../hooks/useTheme'
import { CloseIcon, DownloadIcon, MenuIcon } from './icons'
import Logo from './Logo'
import { navLinks } from './navigation'
import ThemeToggle from './ThemeToggle'

type Props = { theme: Theme; onToggleTheme: () => void }

export default function Header({ theme, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  // Menu mobile ouvert : on bloque le scroll de la page, Échap ferme le menu.
  useEffect(() => {
    if (!open) return
    const burger = burgerRef.current
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      burger?.focus()
    }
  }, [open])

  // Si l'écran repasse en desktop, le menu plein écran n'a plus lieu d'être.
  useEffect(() => {
    const media = matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-page/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between px-6">
        <Logo />

        <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.9375rem] font-medium text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={contact.cv} download={contact.cvFileName} className="btn btn-solid min-h-11 px-5">
            Télécharger mon CV
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>

        <button
          ref={burgerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="inline-flex size-11 items-center justify-center rounded-full border border-card-border bg-card text-ink md:hidden"
        >
          <MenuIcon size={22} />
        </button>
      </div>

      {open && (
        <MobileMenu
          theme={theme}
          onToggleTheme={onToggleTheme}
          onClose={() => setOpen(false)}
          closeRef={closeRef}
        />
      )}
    </header>
  )
}

type MobileMenuProps = Props & {
  onClose: () => void
  closeRef: RefObject<HTMLButtonElement | null>
}

// Rendu dans un portail : le backdrop-filter du header créerait sinon un bloc
// conteneur qui empêcherait le menu fixe de couvrir tout l'écran.
function MobileMenu({ theme, onToggleTheme, onClose, closeRef }: MobileMenuProps) {
  return createPortal(
    <div
      id="menu-mobile"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col bg-page px-6 pb-8 md:hidden"
    >
      <div className="flex h-[72px] items-center justify-between">
        <Logo onClick={onClose} />
        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="inline-flex size-11 items-center justify-center rounded-full border border-card-border bg-card text-ink"
          >
            <CloseIcon size={22} />
          </button>
        </div>
      </div>

      <nav aria-label="Navigation mobile" className="mt-6 flex-1 overflow-y-auto">
        <ul>
          {navLinks.map((link, i) => (
            <li key={link.href} className="border-b border-line first:border-t">
              <a
                href={link.href}
                onClick={onClose}
                className="flex items-baseline gap-4 py-5 font-display text-[32px] font-medium text-ink transition-colors hover:text-accent"
              >
                <span className="font-sans text-sm font-semibold text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a href={contact.cv} download={contact.cvFileName} className="btn btn-solid w-full">
        <DownloadIcon size={18} />
        Télécharger mon CV
      </a>
    </div>,
    document.body,
  )
}
