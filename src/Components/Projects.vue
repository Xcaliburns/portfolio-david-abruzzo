<template>
  <section class="container projects">
    <header class="projects-head">
      <h1>Projets</h1>
      <p class="intro">
        Des jeux finis, des jeux en chantier et quelques projets de développement web.
        Filtre pour aller à l'essentiel.
      </p>
    </header>

    <div class="segmented" role="group" aria-label="Filtrer les projets">
      <span class="indicator" :style="indicatorStyle" aria-hidden="true" />
      <button
        v-for="option in filterOptions"
        :key="option.value"
        :ref="(element) => registerButton(option.value, element)"
        type="button"
        :aria-pressed="activeFilter === option.value"
        :class="{ active: activeFilter === option.value }"
        @click="activeFilter = option.value"
      >
        {{ option.label }}
        <span class="count">{{ countFor(option.value) }}</span>
      </button>
    </div>

    <ol class="project-list">
      <li
        v-for="project in visibleProjects"
        :key="project.id"
        class="project"
        :class="[`cat-${project.category}`, { featured: project.featured }]"
      >
        <div class="project-main">
          <p class="project-meta">
            <span>{{ categories[project.category] }}</span>
            <span v-if="project.platform" class="meta-sep">{{ project.platform }}</span>
            <span v-if="project.status" class="status">{{ project.status }}</span>
          </p>
          <h2>{{ project.title }}</h2>
          <p class="summary">{{ project.summary }}</p>
        </div>

        <div class="project-side">
          <ul class="tech" aria-label="Technologies utilisées">
            <li v-for="item in project.tech" :key="item">{{ item }}</li>
          </ul>
          <ul class="links">
            <li v-for="link in project.links" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
            </li>
          </ul>
        </div>
      </li>
    </ol>

    <p v-if="visibleProjects.length === 0" class="empty">Rien dans cette catégorie pour l'instant.</p>
  </section>
</template>

<script setup lang="ts">
import { categories } from '../data/projects'
import { filterOptions, useProjectFilter } from '../composables/useProjectFilter'

const { activeFilter, visibleProjects, indicatorStyle, countFor, registerButton } = useProjectFilter()
</script>

<style scoped src="../styles/components/Projects.css"></style>
