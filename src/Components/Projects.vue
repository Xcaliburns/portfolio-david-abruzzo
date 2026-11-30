<template>
  <section class="container projects">
    <header class="projects-head">
      <h1>Projets</h1>
      <p class="intro">
        Des applications .NET conçues en formation, et le site de mon studio, que je développe
        et maintiens seul. Ouvre une fiche pour voir la vidéo de soutenance et les captures.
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
      <ProjectCard v-for="project in visibleProjects" :key="project.id" :project="project" />
    </ol>
   
  </section>
</template>

<script setup lang="ts">
import ProjectCard from './ProjectCard.vue'
import { filterOptions, useProjectFilter } from '../composables/useProjectFilter'

const { activeFilter, visibleProjects, indicatorStyle, countFor, registerButton } = useProjectFilter()
</script>

<style scoped src="../styles/components/Projects.css"></style>
