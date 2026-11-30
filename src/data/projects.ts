// Source unique des projets affiches sur le site.
// Categories : jeu (jeux du studio), jam (game jams), educatif, web (developpement)

export type Category = 'jeu' | 'jam' | 'educatif' | 'web'

export interface Project {
  id: string
  title: string
  category: Category
  summary: string
  tech: string[]
  platform?: string
  status?: string
  featured?: boolean
  links: { label: string; href: string }[]
}

export const categories: Record<Category, string> = {
  jeu: 'Jeux du studio',
  jam: 'Game jams',
  educatif: 'Jeux éducatifs',
  web: 'Développement web',
}

export const projects: Project[] = [
  {
    id: '404',
    title: '404: The Absent God',
    category: 'jeu',
    summary:
      'Un metroidvania 2D dessiné à la main. Vexya, chasseuse de trésors, explore la planète 404 et une relique d\'un dieu oublié, entre les machines des Zorgs.',
    tech: ['Unity', 'C#', 'Blender', 'Krita', 'Shaders', 'IA des ennemis'],
    platform: 'Steam',
    status: 'En développement',
    featured: true,
    links: [
      { label: 'Page Steam', href: 'https://store.steampowered.com/app/4822090/404_The_Absent_God/' },
      { label: 'Devlog', href: 'https://kootoapin-studio.pages.dev/blog/devlog-404-octobre-2026' },
      { label: 'Playtest', href: 'https://kootoapin-studio.pages.dev/#contact' },
    ],
  },
  {
    id: 'kitten',
    title: 'Kitten Legends',
    category: 'jeu',
    summary:
      'Un battle royale de chatons en pixel art, piloté par le chat Twitch. Les spectateurs rejoignent la partie avec la commande !join.',
    tech: ['Pixel art', 'Twitch', 'Jeu web'],
    platform: 'Navigateur',
    featured: true,
    links: [
      { label: 'Commandes', href: 'https://kootoapin-studio.pages.dev/kitten-legends/commands' },
    ],
  },
  {
    id: 'laclim',
    title: 'LACLIM : À La Fraîche',
    category: 'jam',
    summary: 'Une course pour la mamie, avec des concurrents à éviter. Un jeu d\'équipe réalisé pendant la Game Jam des Puys 2026.',
    tech: ['Unity', 'Jeu d\'équipe'],
    platform: 'Navigateur',
    status: 'Game Jam des Puys 2026',
    links: [{ label: 'itch.io', href: 'https://runthia.itch.io/laclim-a-la-fraiche' }],
  },
  {
    id: 'erebion',
    title: 'Erebion',
    category: 'jam',
    summary: 'Un jeu d\'équipe réalisé en game jam.',
    tech: ['Unity', 'Jeu d\'équipe'],
    platform: 'itch.io',
    links: [{ label: 'itch.io', href: 'https://keromas.itch.io/erebion' }],
  },
  {
    id: 'hexmoor',
    title: 'The Hexmoor Curse',
    category: 'jam',
    summary: 'Un jeu d\'équipe réalisé en game jam.',
    tech: ['Unity', 'Jeu d\'équipe'],
    platform: 'itch.io',
    links: [{ label: 'itch.io', href: 'https://keromas.itch.io/the-hexmoor-curse' }],
  },
  {
    id: 'deadly',
    title: 'Deadly Shortcut',
    category: 'jam',
    summary: 'Un petit jeu solo pour Halloween, terminé.',
    tech: ['Unreal Engine'],
    platform: 'itch.io',
    links: [{ label: 'itch.io', href: 'https://kootoapin.itch.io/deadly-shrotcut' }],
  },
  {
    id: 'xk',
    title: 'XK Project',
    category: 'jam',
    summary: 'Un jeu solo réalisé en game jam.',
    tech: ['Unreal Engine'],
    platform: 'itch.io',
    links: [{ label: 'itch.io', href: 'https://kootoapin.itch.io/xk-project' }],
  },
  {
    id: 'licorne',
    title: 'La licorne du Père Noël',
    category: 'jam',
    summary: 'Un mini-jeu des fêtes de fin d\'année, jouable directement dans le navigateur.',
    tech: ['Unity'],
    platform: 'Unity Play',
    status: 'Terminé',
    links: [
      {
        label: 'Jouer',
        href: 'https://play.unity.com/fr/games/206eebad-7414-4091-b66a-99351650c611/la-licorne-du-pere-noel',
      },
    ],
  },
  {
    id: 'lis',
    title: 'Lis avec moi',
    category: 'educatif',
    summary: 'Apprendre à lire dès 5 ans : sons, syllabes, puis mots. Sans compte.',
    tech: ['Android', 'Ordinateur'],
    status: 'Jouable',
    links: [{ label: 'Jouer', href: 'https://kootoapin-studio.pages.dev/jeux/lis-avec-moi/' }],
  },
  {
    id: 'robot',
    title: 'Petit robot',
    category: 'educatif',
    summary: 'Une initiation à la programmation dès 5 ans, en 12 niveaux.',
    tech: ['Android', 'Ordinateur'],
    status: 'Jouable',
    links: [{ label: 'Jouer', href: 'https://kootoapin-studio.pages.dev/jeux/petit-robot/' }],
  },
  {
    id: 'compte',
    title: 'Compte avec moi',
    category: 'educatif',
    summary: 'Les premiers nombres, dès 4 ans.',
    tech: ['Android', 'Ordinateur'],
    status: 'Jouable',
    links: [{ label: 'Jouer', href: 'https://kootoapin-studio.pages.dev/jeux/compte-avec-moi/' }],
  },
  {
    id: 'medilabo',
    title: 'API sécurisée et microservices',
    category: 'web',
    summary:
      'Une architecture en microservices avec passerelle, authentification JWT et conteneurs Docker, pour approfondir la répartition des services.',
    tech: ['.NET', 'C#', 'Docker', 'MongoDB', 'SQL Server', 'Ocelot'],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/MedilaboSolutions' }],
  },
  {
    id: 'p8',
    title: 'Amélioration d\'une application distribuée',
    category: 'web',
    summary:
      'Analyse des besoins, programmation asynchrone pour gagner en performance, tests automatisés et pipeline CI/CD.',
    tech: ['.NET', 'C#', 'GitHub Actions', 'Tests unitaires'],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/backend-dot-NET_P8' }],
  },
  {
    id: 'p7',
    title: 'API REST pour un back-end .NET',
    category: 'web',
    summary: 'Une API conçue selon les principes REST, avec une structure claire et une documentation Swagger.',
    tech: ['ASP.NET Core', 'C#', 'Entity Framework', 'SQL Server'],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/Back-end.NET_API_REST' }],
  },
  {
    id: 'nexa',
    title: 'Base de données pour une application .NET',
    category: 'web',
    summary: 'Modélisation puis création d\'une base de données relationnelle pour une application .NET.',
    tech: ['SQL Server', 'MongoDB', 'Modélisation'],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/NexaWorks' }],
  },
  {
    id: 'voitures',
    title: 'Application MVC ASP.NET Core',
    category: 'web',
    summary: 'Une application MVC pour un client, de la conception à la mise en place.',
    tech: ['ASP.NET Core', 'MVC', 'C#'],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/ExpressVoitures' }],
  },
]
