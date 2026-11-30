// Competences affichees sur la page d'accueil, regroupees par domaine.

export interface SkillGroup {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Back-end',
    items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework', 'API REST', 'Microservices'],
  },
  {
    title: 'Front-end',
    items: ['TypeScript', 'Vue', 'React', 'Astro', 'HTML/CSS', 'Accessibilité'],
  },
  {
    title: 'Données',
    items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Supabase', 'Modélisation'],
  },
  {
    title: 'Qualité et livraison',
    items: ['xUnit', 'Moq', 'Git', 'GitHub Actions', 'Docker', 'Cloudflare Pages'],
  },
]
