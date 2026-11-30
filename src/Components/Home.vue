<template>
  <section class="hero container">
    <div class="hero-text">
      <h1>David<br />Abruzzo</h1>
      <p class="lede">
        Développeur Unity et C#. Je fais surtout des jeux en 2D, et je les publie
        sous Kootoapin Studio, prononcé « couteau à pain ».
      </p>
      <p>
        Titulaire d'un titre de concepteur développeur logiciel, je suis aussi bénévole
        à la Maison de la culture numérique de Forbach, où j'apprends à coder aux plus jeunes.
      </p>
      <div class="hero-actions">
        <router-link to="/projects" class="btn btn-primary">Voir les jeux</router-link>
        <a href="https://store.steampowered.com/app/4822090/404_The_Absent_God/" target="_blank" rel="noopener noreferrer" class="btn">
          Ajouter 404 à ma liste Steam
        </a>
      </div>
    </div>

    <figure class="hero-loaf">
      <button
        type="button"
        class="loaf-button"
        :class="{ 'is-cut': isCut }"
        aria-label="Rejouer la coupe du pain"
        @click="playCut"
      >
        <svg viewBox="0 0 400 320" role="img" aria-hidden="true">
          <defs>
            <clipPath id="left-half"><rect x="0" y="0" width="200" height="320" /></clipPath>
            <clipPath id="right-half"><rect x="200" y="0" width="200" height="320" /></clipPath>
          </defs>

          <!-- Moitie gauche -->
          <g class="half half-left" clip-path="url(#left-half)">
            <path class="loaf" d="M46 268 C22 178 70 84 200 82 C330 84 378 178 354 268 Z" />
            <path class="crumb" d="M96 170 q8 -14 18 -2 M130 200 q10 -12 20 0 M80 226 q8 -10 16 2 M150 140 q6 -10 14 0" />
          </g>

          <!-- Moitie droite -->
          <g class="half half-right" clip-path="url(#right-half)">
            <path class="loaf" d="M46 268 C22 178 70 84 200 82 C330 84 378 178 354 268 Z" />
            <path class="crumb" d="M236 150 q8 -14 18 -2 M262 214 q10 -12 20 0 M300 180 q8 -10 16 2 M280 118 q6 -10 14 0" />
          </g>

          <!-- Lame qui descend puis traverse le pain -->
          <g class="blade">
            <rect class="handle" x="186" y="6" width="28" height="22" rx="4" />
            <path class="blade-shape" :d="bladePath" />
          </g>

          <!-- Plan de coupe -->
          <path class="board" d="M20 280 H380" />
        </svg>
      </button>
      <figcaption class="handwritten">
        Clique pour recouper.
      </figcaption>
    </figure>
  </section>

  <section class="container studio-note">
    <p class="section-intro">
      Le studio fait deux sortes de jeux : des jeux d'auteur avec une ambiance forte, comme
      <router-link to="/projects">404: The Absent God</router-link>, et des jeux pour les enfants,
      comme <router-link to="/projects">Lis avec moi</router-link>. Entre les deux, des game jams,
      dont certaines sont à jouer depuis le navigateur.
    </p>
  </section>
</template>

<script setup lang="ts">
import { useLoafCut } from '../composables/useLoafCut'

const { bladePath, isCut, playCut } = useLoafCut()
</script>

<style scoped src="../styles/components/Home.css"></style>
