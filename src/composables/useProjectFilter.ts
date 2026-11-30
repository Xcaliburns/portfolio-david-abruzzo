import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { categories, projects, type Category } from '../data/projects'

export type FilterValue = 'all' | Category

export const filterOptions: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Tout' },
  ...(Object.keys(categories) as Category[]).map((value) => ({ value, label: categories[value] })),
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
      height: `${button.offsetHeight}px`,
      transform: `translate(${button.offsetLeft}px, ${button.offsetTop}px)`,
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
