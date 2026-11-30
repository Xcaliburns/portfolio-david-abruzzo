import { ref } from 'vue'

// Etat ouvert/ferme d'un element depliable
export function useDisclosure(initiallyOpen = false) {
  const isOpen = ref(initiallyOpen)

  function open() {
    isOpen.value = true
  }

  function toggle() {
    isOpen.value = !isOpen.value
  }

  return { isOpen, open, toggle }
}
