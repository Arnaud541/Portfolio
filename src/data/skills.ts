export type Skill = {
  name: string
  /** Chemin du logo ; absent = icône « base de données » neutre en accent. */
  logo?: string
  /** Variante blanche pour le thème sombre (logos noirs). */
  logoDark?: string
  /** Couleur officielle de la marque, utilisée pour l'ombre au survol. */
  color: string
}

export type SkillGroup = {
  title: string
  skills: Skill[]
}

const t = (file: string) => `/images/technos/${file}.png`

export const skillGroups: SkillGroup[] = [
  {
    title: 'Web',
    skills: [
      { name: 'PHP', logo: t('php'), color: '#777BB4' },
      { name: 'Laravel', logo: t('laravel'), color: '#FF2D20' },
      { name: 'React', logo: t('react'), color: '#61DAFB' },
      { name: 'Next.js', logo: t('nextjs'), logoDark: t('nextjs-white'), color: '#000000' },
      { name: 'Svelte', logo: t('svelte'), color: '#FF3E00' },
      { name: 'JavaScript', logo: t('javascript'), color: '#F7DF1E' },
      { name: 'jQuery', logo: t('jquery'), color: '#0769AD' },
      { name: 'TypeScript', logo: t('typescript'), color: '#3178C6' },
      { name: 'Tailwind', logo: t('tailwind'), color: '#06B6D4' },
    ],
  },
  {
    title: 'Bases de données',
    skills: [
      { name: 'MySQL', logo: t('mysql'), color: '#4479A1' },
      { name: 'PostgreSQL', logo: t('postgresql'), color: '#4169E1' },
      { name: 'SQL Server', color: '#8C1D2F' },
      { name: 'Supabase', logo: t('supabase'), color: '#3FCF8E' },
    ],
  },
  {
    title: 'Outils',
    skills: [
      { name: 'Git', logo: t('git'), color: '#F05032' },
      { name: 'GitHub', logo: t('github'), logoDark: t('github-white'), color: '#181717' },
      { name: 'Docker', logo: t('docker'), color: '#2496ED' },
      { name: 'Claude Code', logo: t('claude'), color: '#D97757' },
    ],
  },
]
