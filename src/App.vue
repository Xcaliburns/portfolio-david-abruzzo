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
        David Abruzzo. Site écrit avec Vue 3, TypeScript et Vite.
      
      <a href="https://www.akrealities.com/">Les copains : Studio de réalité virtuelle, XR et 3D · Moselle</a>
       </p> 
    </footer>
  </div>
</template>

<script setup lang="ts">
import Navigation from './Components/Navigation.vue'
</script>

<style src="./styles/App.css"></style>
