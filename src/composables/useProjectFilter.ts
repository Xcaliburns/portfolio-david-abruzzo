import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { projects, type Category } from '../data/projects'

export type FilterValue = 'all' | Category

export const filterOptions: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Tout' },
  { value: 'jeu', label: 'Jeux du studio' },
  { value: 'jam', label: 'Game jams' },
  { value: 'educatif', label: 'Éducatifs' },
  { value: 'web', label: 'Web' },
]

// Filtre des projets et position du curseur du controle segmente
export function useProjectFilter() {
  const activeFilter = ref<FilterValue>('all')
  const filterButtons = new Map<FilterValue, HTMLElement>()
  const indicatorStyle = ref<Record<string, string>>({})

  const visibleProjects = computed(() =>
    activeFilter.value === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter.value),
  )

  function countFor(value: FilterValue): number {
    return value === 'all'
      ? projects.length
      : projects.filter((project) => project.category === value).length
  }

  function registerButton(value: FilterValue, element: unknown) {
    if (element instanceof HTMLElement) filterButtons.set(value, element)
  }

  function updateIndicator() {
    const button = filterButtons.get(activeFilter.value)
    if (!button) return
    indicatorStyle.value = {
      width: `${button.offsetWidth}px`,
      transform: `translateX(${button.offsetLeft}px)`,
    }
  }

  watch(activeFilter, () => nextTick(updateIndicator))

  onMounted(() => {
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
  })

  onBeforeUnmount(() => window.removeEventListener('resize', updateIndicator))

  return { activeFilter, visibleProjects, indicatorStyle, countFor, registerButton }
}
