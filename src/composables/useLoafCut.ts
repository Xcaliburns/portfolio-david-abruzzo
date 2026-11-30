import { onBeforeUnmount, onMounted, ref } from 'vue'

const CUT_DELAY_MS = 350

// Trace la lame en dents de scie du couteau a pain
function buildBladePath(): string {
  let path = 'M194 34 L206 34 '
  for (let y = 44; y <= 300; y += 10) {
    const x = (y / 10) % 2 === 0 ? 212 : 206
    path += `L${x} ${y} `
  }
  return path + 'L200 318 L194 300 Z'
}

// Animation de coupe du pain de l'accueil
export function useLoafCut() {
  const bladePath = buildBladePath()
  const isCut = ref(false)
  let cutTimer: number | undefined

  function playCut() {
    window.clearTimeout(cutTimer)
    isCut.value = false
    cutTimer = window.setTimeout(() => (isCut.value = true), CUT_DELAY_MS)
  }

  onMounted(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      isCut.value = true
    } else {
      playCut()
    }
  })

  onBeforeUnmount(() => window.clearTimeout(cutTimer))

  return { bladePath, isCut, playCut }
}
