<template>
  <header class="navigation">
    <div class="nav-container">
      <router-link to="/" class="nav-brand">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 40 40">
            <path d="M6 26 Q6 14 20 12 Q34 14 34 26 Z" />
            <path d="M14 22 L26 22" />
          </svg>
        </span>
        David Abruzzo
      </router-link>

      <nav aria-label="Navigation principale">
        <ul class="nav-links">
          <li><router-link to="/">Accueil</router-link></li>
          <li><router-link to="/projects">Projets</router-link></li>
          <li><router-link to="/cv">CV</router-link></li>
          <li><router-link to="/about">Contact</router-link></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped src="../styles/components/Navigation.css"></style>
