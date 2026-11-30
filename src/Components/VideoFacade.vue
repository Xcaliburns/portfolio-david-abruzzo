<template>
  <div class="video">
    <iframe
      v-if="isOpen"
      :src="`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`"
      :title="title"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    />
    <button v-else type="button" class="poster" @click="open">
      <img :src="`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`" alt="" loading="lazy" />
      <span class="play">Lire la présentation vidéo</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useDisclosure } from '../composables/useDisclosure'

defineProps<{ videoId: string; title: string }>()

const { isOpen, open } = useDisclosure()
</script>

<style scoped src="../styles/components/VideoFacade.css"></style>
