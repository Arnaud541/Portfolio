export type Experience = {
  dates: string
  role: string
  company: string
  contract: string
  city: string
  description: string
  technos: string[]
  logo: string
  /** En thème sombre, pose le logo sur un carré blanc (logos sombres ou peu contrastés). */
  whiteBgInDark?: boolean
}

export const experiences: Experience[] = [
  {
    dates: "avr. 2026 — aujourd'hui",
    role: 'Développeur Web',
    company: 'All in Box',
    contract: 'CDI',
    city: 'Woippy',
    description:
      "Développement d'un assistant marketing pour les commerces, lieux d'accueil et acteurs des territoires.",
    technos: ['Laravel', 'React', 'JavaScript', 'MySQL'],
    logo: '/images/logos/allinbox.png',
  },
  {
    dates: 'janv. — août 2025',
    role: 'Développeur Web',
    company: 'Orange',
    contract: 'Alternance',
    city: 'Nancy',
    description:
      "Développement d'une application web interne de suivi des demandes d'évolutions contractuelles, à destination des fournisseurs.",
    technos: ['PHP', 'JavaScript'],
    logo: '/images/logos/orange.png',
    whiteBgInDark: true,
  },
  {
    dates: 'oct. 2023 — juil. 2024',
    role: 'Développeur Web',
    company: 'Tech4Gaia',
    contract: 'Alternance',
    city: 'Strasbourg',
    description:
      "Développement d'une application de visualisation des données de ruches pour les apiculteurs.",
    technos: ['Svelte', 'ThingsBoard', 'Supabase'],
    logo: '/images/logos/tech4gaia.png',
    whiteBgInDark: true,
  },
  {
    dates: 'avr. — juil. 2023',
    role: 'Développeur Web',
    company: 'Orange',
    contract: 'Stage',
    city: 'Nancy',
    description: "Développement d'une application web interne de gestion d'audits fournisseurs.",
    technos: ['PHP', 'JavaScript'],
    logo: '/images/logos/orange.png',
    whiteBgInDark: true,
  },
  {
    dates: 'janv. — févr. 2022',
    role: 'Développeur Web',
    company: 'Délégation académique au numérique éducatif',
    contract: 'Stage',
    city: 'Nancy',
    description:
      "Développement d'une plateforme qui rassemble en un seul endroit des ressources pédagogiques fiables pour les professeurs.",
    technos: ['JavaScript', 'MySQL', 'jQuery'],
    logo: '/images/logos/drane.png',
    whiteBgInDark: true,
  },
  {
    dates: 'mai — juin 2021',
    role: 'Développeur / Intégrateur',
    company: 'LorraineAUcoeur',
    contract: 'Stage',
    city: 'Saint-Max',
    description:
      "Développement d'un algorithme de comparaison de listes de restaurants pour produire une liste enrichie.",
    technos: ['PHP', 'MySQL'],
    logo: '/images/logos/lorraineaucoeur.png',
  },
]
