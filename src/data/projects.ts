export type Project = {
  title: string
  description: string
  technos: string[]
  url: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
}

export const projects: Project[] = [
  {
    title: 'Nos Restos',
    description:
      'Un carnet de restaurants à deux : photos, avis, localisation, note sur 10, la liste des adresses à tester et un tri par cuisine ou par pays. On invite sa moitié par simple lien.',
    technos: ['Laravel', 'React', 'TypeScript', 'Docker'],
    url: 'https://nosrestos.app',
    image: '/images/nos-restos.webp',
    imageAlt: "Capture d'écran de Nos Restos : la liste des restaurants avec photos et notes",
    imageWidth: 1600,
    imageHeight: 914,
  },
  {
    title: 'CineHub',
    description:
      'Ma cinémathèque personnelle : les films à l\'affiche et à venir, une recherche en direct, des fiches détaillées avec casting, des favoris et des commentaires. Connexion avec GitHub ou Google.',
    technos: ['Next.js', 'TypeScript', 'Prisma', 'MySQL', 'Tailwind CSS'],
    url: 'https://cine-hub-coral.vercel.app/',
    image: '/images/cinehub.webp',
    imageAlt: "Capture d'écran de CineHub : les films à l'affiche",
    imageWidth: 1320,
    imageHeight: 930,
  },
]
