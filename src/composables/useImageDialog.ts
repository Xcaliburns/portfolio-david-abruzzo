import { ref, useTemplateRef } from 'vue'
import type { ProjectImage } from '../data/projects'

// Affiche une capture en grand dans un <dialog> natif (Echap et focus geres par le navigateur).
// templateRefName : valeur de l'attribut ref du <dialog> dans le template.
export function useImageDialog(templateRefName: string) {
  const dialogElement = useTemplateRef<HTMLDialogElement>(templateRefName)
  const activeImage = ref<ProjectImage | null>(null)

  function showImage(image: ProjectImage) {
    activeImage.value = image
    dialogElement.value?.showModal()
  }

  function closeImage() {
    dialogElement.value?.close()
  }

  // Un clic sur le fond (le dialog lui-meme, hors de l'image) ferme la vue
  function closeOnBackdrop(event: MouseEvent) {
    if (event.target === dialogElement.value) closeImage()
  }

  return { activeImage, showImage, closeImage, closeOnBackdrop }
}
