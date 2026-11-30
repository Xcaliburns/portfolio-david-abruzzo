// Prefixe un fichier de public/ avec la base de deploiement (GitHub Pages sert le site sous un sous-chemin)
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
