// Illustrations « En dehors du code ». Les couleurs qui changent avec le thème
// passent par des variables CSS (--illu-ground, --illu-dark, --card).

type Props = { className?: string }

export function PowerliftingIllustration({ className }: Props) {
  return (
    <svg
      role="img"
      aria-label="Petit personnage de profil en squat, barre chargée sur le haut du dos"
      viewBox="0 0 120 120"
      className={className}
    >
      <ellipse cx="62" cy="110" rx="34" ry="4" fill="var(--illu-ground)" />
      <circle cx="54" cy="47" r="19" fill="#C8102E" />
      <circle cx="54" cy="47" r="12" fill="none" stroke="#A50D26" strokeWidth="2" />
      <circle cx="54" cy="47" r="3.5" fill="#9AA0A6" />
      <path d="M65 104 L75 80" fill="none" stroke="#F5C9A8" strokeWidth="9" strokeLinecap="round" />
      <path d="M75 80 L44 84" fill="none" stroke="var(--illu-dark)" strokeWidth="11" strokeLinecap="round" />
      <ellipse cx="68" cy="106" rx="10" ry="4" fill="var(--illu-dark)" />
      <path d="M44 84 L59 53" fill="none" stroke="#8C1D2F" strokeWidth="15" strokeLinecap="round" />
      <circle cx="71" cy="38" r="9.5" fill="#F5C9A8" />
      <path
        d="M61.6 39 Q60.5 28.5 71 28.5 Q78.5 28.8 79.8 33 Q73 30.5 67 33 Q63.5 35 63.5 40 Z"
        fill="var(--illu-dark)"
      />
      <path
        d="M59 56 L48 61 L52 48"
        fill="none"
        stroke="#F5C9A8"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="75" cy="36" r="1.8" fill="#2B1A10" />
      <path d="M72 32 L77.5 33.5" stroke="#2B1A10" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="75" cy="41" rx="2.8" ry="1.8" fill="#E37C8A" />
      <path d="M76 44.5 L80 43.5" stroke="#2B1A10" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M86 26 Q83 31 86 33 Q89 31 86 26 Z" fill="#7EC8E3" />
      <path
        d="M30 92 L30 100 M26 96 L30 100 L34 96"
        fill="none"
        stroke="#8C1D2F"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BurgerIllustration({ className }: Props) {
  return (
    <svg
      role="img"
      aria-label="Double cheeseburger croqué avec un pic et un petit drapeau"
      viewBox="0 0 120 120"
      className={className}
    >
      <ellipse cx="60" cy="112" rx="38" ry="4" fill="var(--illu-ground)" />
      <path d="M22 92 Q22 105 36 105 L84 105 Q98 105 98 92 Z" fill="#E0A458" />
      <rect x="18" y="80" width="84" height="13" rx="6.5" fill="#6B3A22" />
      <path
        d="M18 78 L102 78 L102 82 L72 82 L67 90 L62 82 L30 82 L26 88 L22 82 L18 82 Z"
        fill="#F6C453"
      />
      <rect x="18" y="66" width="84" height="13" rx="6.5" fill="#7A4428" />
      <path
        d="M18 64 L102 64 L102 68 L91 68 L86 77 L81 68 L45 68 L40 76 L35 68 L18 68 Z"
        fill="#F6C453"
      />
      <rect x="22" y="58" width="76" height="6" rx="3" fill="#D9483B" />
      <path
        d="M14 57 Q20 50 26 57 Q32 50 38 57 Q44 50 50 57 Q56 50 62 57 Q68 50 74 57 Q80 50 86 57 Q92 50 98 57 Q105 58 100 61 L20 61 Q11 60 14 57 Z"
        fill="#6DBE5A"
      />
      <path d="M16 54 Q16 18 60 18 Q104 18 104 54 Z" fill="#E8A85A" />
      <path
        d="M28 40 Q32 28 46 23"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.35"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g fill="#FFF3D6">
        <ellipse cx="38" cy="32" rx="2.6" ry="1.5" transform="rotate(-30 38 32)" />
        <ellipse cx="52" cy="26" rx="2.6" ry="1.5" />
        <ellipse cx="70" cy="27" rx="2.6" ry="1.5" transform="rotate(15 70 27)" />
        <ellipse cx="46" cy="40" rx="2.6" ry="1.5" transform="rotate(-10 46 40)" />
        <ellipse cx="80" cy="42" rx="2.6" ry="1.5" transform="rotate(30 80 42)" />
        <ellipse cx="30" cy="46" rx="2.6" ry="1.5" transform="rotate(-40 30 46)" />
      </g>
      {/* La « croquée » prend la couleur de fond de la carte */}
      <g fill="var(--card)">
        <circle cx="99" cy="26" r="9" />
        <circle cx="107" cy="37" r="9" />
        <circle cx="89" cy="18" r="8" />
      </g>
      <line x1="58" y1="5" x2="58" y2="40" stroke="#C9A27A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M58 5 L77 9 L58 14 Z" fill="#8C1D2F" />
      <path d="M12 22 L14 28 L20 30 L14 32 L12 38 L10 32 L4 30 L10 28 Z" fill="#F6C453" />
      <path
        d="M110 62 L111.5 66.5 L116 68 L111.5 69.5 L110 74 L108.5 69.5 L104 68 L108.5 66.5 Z"
        fill="#F6C453"
      />
    </svg>
  )
}
