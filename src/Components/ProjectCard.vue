<template>
  <li class="project" :class="{ featured: project.featured, open: isOpen }">
    <div class="project-head">
      <p class="project-category">{{ categories[project.category] }}</p>
      <h2>{{ project.title }}</h2>
      <p class="summary">{{ project.summary }}</p>
      <ul class="tech" aria-label="Technologies utilisées">
        <li v-for="item in project.tech" :key="item">{{ item }}</li>
      </ul>
    </div>

    <div class="project-actions">
      <button
        type="button"
        class="toggle"
        :aria-expanded="isOpen"
        :aria-controls="`details-${project.id}`"
        @click="toggle"
      >
        {{ isOpen ? 'Masquer le détail' : 'Voir le détail' }}
      </button>
      <ul class="links">
        <li v-for="link in project.links" :key="link.href">
          <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
        </li>
      </ul>
    </div>

    <div :id="`details-${project.id}`" class="details" :inert="!isOpen">
      <div class="details-inner">
        <ul v-if="project.highlights" class="highlights">
          <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
        </ul>

        <div v-if="project.parts" class="parts">
          <section v-for="part in project.parts" :key="part.title" class="part">
            <h3>{{ part.title }}</h3>
            <p>{{ part.text }}</p>
            <ul class="tech">
              <li v-for="item in part.tech" :key="item">{{ item }}</li>
            </ul>
          </section>
        </div>

        <div v-if="project.videoId || project.images" class="media">
          <VideoFacade
            v-if="project.videoId && isOpen"
            :video-id="project.videoId"
            :title="`Présentation : ${project.title}`"
          />
          <ul v-if="project.images" class="gallery">
            <li v-for="image in project.images" :key="image.src">
              <button type="button" class="thumb" @click="showImage(image)">
                <img :src="assetUrl(image.src)" :alt="image.alt" loading="lazy" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <dialog ref="lightbox" class="lightbox" @click="closeOnBackdrop">
      <figure v-if="activeImage">
        <img :src="assetUrl(activeImage.src)" :alt="activeImage.alt" />
        <figcaption>{{ activeImage.alt }}</figcaption>
      </figure>
      <button type="button" class="close" @click="closeImage">Fermer</button>
    </dialog>
  </li>
</template>

<script setup lang="ts">
import VideoFacade from './VideoFacade.vue'
import { categories, type Project } from '../data/projects'
import { useDisclosure } from '../composables/useDisclosure'
import { useImageDialog } from '../composables/useImageDialog'
import { assetUrl } from '../utils/assetUrl'

defineProps<{ project: Project }>()

const { isOpen, toggle } = useDisclosure()
const { activeImage, showImage, closeImage, closeOnBackdrop } = useImageDialog('lightbox')
</script>

<style scoped src="../styles/components/ProjectCard.css"></style>
