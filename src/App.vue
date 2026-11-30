<template>
  <div id="app">
    <Navigation />
    <main class="main-content">
      <router-view v-slot="{ Component, route }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <footer class="site-footer">
      <p>
        Kootoapin Studio, prononcé comme « couteau à pain ». Fait à la main, avec Vue.
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navigation from './Components/Navigation.vue'
</script>

<style src="./styles/App.css"></style>
