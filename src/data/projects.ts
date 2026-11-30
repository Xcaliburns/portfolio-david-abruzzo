// Source unique des projets affiches dans le portfolio.

export type Category = 'web' | 'backend' | 'qualite'

export interface ProjectImage {
  src: string
  alt: string
}

export interface ProjectPart {
  title: string
  text: string
  tech: string[]
}

export interface Project {
  id: string
  title: string
  category: Category
  summary: string
  tech: string[]
  highlights?: string[]
  parts?: ProjectPart[]
  videoId?: string
  images?: ProjectImage[]
  featured?: boolean
  links: { label: string; href: string }[]
}

export const categories: Record<Category, string> = {
  web: 'Web',
  backend: 'Back-end .NET',
  qualite: 'Conception et qualité',
}

export const projects: Project[] = [
  {
    id: 'kootoapin-site',
    title: 'Site Kootoapin Studio',
    category: 'web',
    featured: true,
    summary:
      'Le site de mon studio, migré de pages HTML dupliquées vers Astro pour factoriser la mise en page et soigner le référencement. Il héberge aussi deux applications web écrites sans framework.',
    tech: ['Astro', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Cloudflare Pages'],
    parts: [
      {
        title: 'Le site',
        text: 'Layout et composants partagés, articles de blog en Markdown validés par un schéma, sitemap généré, en-têtes de cache réglés par route. Formulaires sans back-end et prise de rendez-vous intégrée.',
        tech: ['Astro', 'Content collections', 'Zod', 'EmailJS', 'Cal.com', 'SEO'],
      },
      {
        title: 'Kitten Legends',
        text: 'Une application temps réel affichée en overlay de stream : elle lit le chat Twitch, fait évoluer une partie sur Canvas et enregistre la progression des joueurs en base.',
        tech: ['Canvas', 'Modules ES', 'WebSocket', 'API Twitch', 'Supabase', 'PostgreSQL'],
      },
      {
        title: 'Applications éducatives',
        text: 'Trois applications pour enfants, utilisables sur mobile et ordinateur sans compte, avec lecture à voix haute et progression conservée dans le navigateur.',
        tech: ['JavaScript', 'Web Speech API', 'localStorage', 'Responsive'],
      },
    ],
    links: [
      { label: 'Voir le site', href: 'https://kootoapin-studio.pages.dev/' },
      { label: 'Commandes Kitten Legends', href: 'https://kootoapin-studio.pages.dev/kitten-legends/commands' },
      { label: 'Lis avec moi', href: 'https://kootoapin-studio.pages.dev/jeux/lis-avec-moi/' },
    ],
  },
  {
    id: 'medilabo',
    title: 'Application en microservices',
    category: 'backend',
    summary:
      'Une application de suivi de patients et de calcul du risque de diabète, découpée en microservices derrière une passerelle, avec une interface Razor Pages.',
    highlights: [
      'Concevoir une architecture en microservices avec une passerelle Ocelot',
      'Sécuriser les échanges avec JWT et Identity',
      'Combiner une base relationnelle et une base NoSQL',
      'Mettre en cache les réponses de la passerelle',
      'Orchestrer les services et les bases avec Docker Compose',
    ],
    tech: [
      '.NET 8',
      'C#',
      'ASP.NET Core',
      'Razor Pages',
      'Ocelot',
      'JWT',
      'Identity',
      'Entity Framework Core',
      'SQL Server',
      'MongoDB',
      'Swagger',
      'Docker Compose',
    ],
    videoId: 'z5jchojtsHA',
    images: [
      { src: 'images/projects/SchemaProjet10.png', alt: 'Schéma général de l\'architecture en microservices' },
      { src: 'images/projects/Illustration2Projet10.png', alt: 'Écran de la liste des patients' },
      { src: 'images/projects/IllustrationProjet10.png', alt: 'Écran des notes d\'un patient' },
    ],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/MedilaboSolutions' }],
  },
  {
    id: 'p8',
    title: 'Amélioration d\'une application distribuée',
    category: 'backend',
    summary:
      'L\'optimisation d\'une application existante : programmation asynchrone et parallèle, mesure des gains, puis automatisation des tests.',
    highlights: [
      'Analyser les besoins et mesurer les performances',
      'Paralléliser les traitements coûteux',
      'Mettre en place un pipeline CI/CD avec GitHub Actions',
    ],
    tech: ['.NET', 'C#', 'Async/await', 'GitHub Actions', 'Tests unitaires', 'Coverlet'],
    videoId: 'yp84Y_ybFx0',
    images: [
      { src: 'images/projects/DiagrammeDeClasseP8.png', alt: 'Diagramme de classes de l\'application' },
      { src: 'images/projects/ResultatsP8.png', alt: 'Résultats des mesures de performance' },
      { src: 'images/projects/CouvertureTestsP8.png', alt: 'Rapport de couverture de tests Coverlet' },
    ],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/backend-dot-NET_P8' }],
  },
  {
    id: 'p7',
    title: 'API REST pour un back-end .NET',
    category: 'backend',
    summary: 'Une API REST structurée en couches, documentée avec Swagger et couverte par des tests.',
    highlights: [
      'Respecter les principes REST',
      'Séparer domaine et transport avec des DTO',
      'Documenter l\'API avec Swagger',
    ],
    tech: ['ASP.NET Core', 'C#', 'Entity Framework', 'SQL Server', 'DDD', 'DTO', 'Swagger'],
    videoId: 'OKC2xe5O8L0',
    images: [
      { src: 'images/projects/SchemaArchitecturep7.png', alt: 'Schéma de l\'architecture de l\'API' },
      { src: 'images/projects/SwaggerP7.png', alt: 'Documentation Swagger des points d\'accès' },
      { src: 'images/projects/TestExplorerP7.webp', alt: 'Explorateur de tests de Visual Studio' },
    ],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/Back-end.NET_API_REST' }],
  },
  {
    id: 'nexaworks',
    title: 'Modélisation d\'une base de données',
    category: 'backend',
    summary: 'Un modèle entité-association transformé en base relationnelle, puis interrogé en SQL et en LINQ.',
    highlights: [
      'Concevoir le modèle entité-association',
      'Créer et alimenter la base',
      'Écrire les requêtes du client en SQL et en LINQ',
    ],
    tech: ['SQL Server', 'Entity Framework', 'C#', 'LINQ', 'Modélisation'],
    videoId: 'WGgpX56Bhlk',
    images: [
      { src: 'images/projects/P6ModeleDonneWhimsical.webp', alt: 'Modèle de données dessiné dans Whimsical' },
      { src: 'images/projects/P6ModeleDonneSqlServer.webp', alt: 'Diagramme de la base dans SQL Server' },
    ],
    links: [
      { label: 'Code source', href: 'https://github.com/Xcaliburns/NexaWorks' },
      { label: 'Requêtes LINQPad', href: 'https://github.com/Xcaliburns/NexaworksLivrables' },
    ],
  },
  {
    id: 'express-voitures',
    title: 'Application MVC ASP.NET Core',
    category: 'web',
    summary: 'Une application web complète pour un revendeur de voitures, avec gestion du catalogue et attention portée à l\'accessibilité.',
    highlights: [
      'Développer les fonctionnalités demandées par le client',
      'Respecter le modèle MVC',
      'Concevoir des formulaires accessibles',
    ],
    tech: ['ASP.NET Core', 'MVC', 'Razor', 'C#', 'SQL Server', 'HTML/CSS'],
    videoId: 'Ywbd_VYMEDo',
    images: [
      { src: 'images/projects/P5Home.webp', alt: 'Page d\'accueil du catalogue' },
      { src: 'images/projects/P5FormulaireAjout.png', alt: 'Formulaire d\'ajout d\'un véhicule' },
      { src: 'images/projects/P5ConfirmationSuppression.png', alt: 'Confirmation de suppression d\'un véhicule' },
    ],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/ExpressVoitures' }],
  },
  {
    id: 'p4',
    title: 'Conception d\'une application pour un client',
    category: 'qualite',
    summary: 'De l\'analyse du besoin au cahier des charges : choix techniques, modélisation UML et organisation agile.',
    highlights: [
      'Rédiger le cahier des charges',
      'Justifier les choix techniques par une veille',
      'Planifier le projet en méthode agile',
    ],
    tech: ['UML', 'Agile', 'Trello', '.NET', 'Cahier des charges'],
    videoId: '6Z6kBjyAxe0',
    images: [
      { src: 'images/projects/P4DiagrammeClasses.webp', alt: 'Diagramme de classes UML' },
      { src: 'images/projects/P4Capture.png', alt: 'Tableau d\'organisation du projet' },
    ],
    links: [
      {
        label: 'Cahier des charges',
        href: 'https://1drv.ms/w/c/224d00a06f515638/ERv6Abcw6KFGjFvfwcuSG1kBQIdgnv0xTYs64CzKOte13w?e=LdRJMV',
      },
    ],
  },
  {
    id: 'p3',
    title: 'Tests et nouvelle fonctionnalité .NET',
    category: 'qualite',
    summary: 'Une fonctionnalité ajoutée en partant des tests, puis validée par des tests d\'intégration.',
    highlights: [
      'Écrire les tests unitaires avec xUnit et Moq',
      'Corriger le code à partir des résultats',
      'Valider l\'ensemble par des tests d\'intégration',
    ],
    tech: ['.NET', 'C#', 'xUnit', 'Moq', 'Entity Framework'],
    videoId: 'ecuw0GBOTiM',
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/p3Dotnet' }],
  },
  {
    id: 'p2',
    title: 'Débogage d\'une application .NET',
    category: 'qualite',
    summary: 'La recherche et la correction de bugs dans une application existante, avec Git pour suivre chaque correction.',
    highlights: [
      'Diagnostiquer avec le débogueur de Visual Studio',
      'Couvrir les corrections par des tests',
      'Versionner le travail avec Git',
    ],
    tech: ['.NET', 'C#', 'Visual Studio', 'xUnit', 'Git'],
    videoId: 'JP6F7mgaFLk',
    images: [{ src: 'images/projects/P2Capture.png', alt: 'Capture de l\'application déboguée' }],
    links: [{ label: 'Code source', href: 'https://github.com/Xcaliburns/DotNetprojet2' }],
  },
]
