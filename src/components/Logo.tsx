export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="font-display text-2xl font-bold tracking-tight text-ink"
      aria-label="Arnaud, retour en haut de la page"
    >
      Arnaud<span className="text-accent">.</span>
    </a>
  )
}
