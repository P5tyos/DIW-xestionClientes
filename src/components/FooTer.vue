<template>
  <!-- pé de páxina (vidro líquido): barra crema esmerillada coma o menú, cunha liña verde arriba.
       Ligazóns en verde escuro (titulo, 7:1 sobre o crema), subliñadas; ao pasar o rato, en acento -->
  <!-- desde md o pé queda fixo abaixo (sticky bottom-0) e a páxina pasa por debaixo; no móbil vai despois do contido -->
  <footer class="barra-vidro mt-12 border-t-2 border-acento-claro px-4 py-3 text-sm md:sticky md:bottom-0 md:z-20">
    <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
      <!-- Sobre nós (antes no menú), primeira da fila, co mesmo estilo ca Aviso Legal.
           Páxina actual (router-link-active): en negra, sen o subliñado normal e cunha liña verde debaixo, coma no menú
           (a liña transparente está sempre, así o texto non salta ao cambiar de páxina) -->
      <RouterLink
        to="/sobrenos"
        class="border-b-2 border-transparent text-titulo underline hover:text-acento [&.router-link-active]:border-acento [&.router-link-active]:font-semibold [&.router-link-active]:no-underline"
      >
        Sobre nós
      </RouterLink>
      <RouterLink
        to="/avisolegal"
        class="border-b-2 border-transparent text-titulo underline hover:text-acento [&.router-link-active]:border-acento [&.router-link-active]:font-semibold [&.router-link-active]:no-underline"
      >
        Aviso Legal
      </RouterLink>
      <!-- REQ-001: navegación tamén a Política de Privacidade e a Rexistro (mesmo estilo).
           Rexistro só sen sesión iniciada: con sesión non ten sentido crear outra conta -->
      <RouterLink
        to="/politica-privacidad"
        class="border-b-2 border-transparent text-titulo underline hover:text-acento [&.router-link-active]:border-acento [&.router-link-active]:font-semibold [&.router-link-active]:no-underline"
      >
        Política de privacidade
      </RouterLink>
      <RouterLink
        v-if="!authStore.estaAutenticado"
        to="/rexistro"
        class="border-b-2 border-transparent text-titulo underline hover:text-acento [&.router-link-active]:border-acento [&.router-link-active]:font-semibold [&.router-link-active]:no-underline"
      >
        Rexistro
      </RouterLink>
      <span>© {{ new Date().getFullYear() }} Sanidad Teis — Desenvolvido en Vue 3 por</span>
      <a
        href="https://github.com/P5tyos"
        target="_blank"
        rel="noopener"
        class="text-titulo underline hover:text-acento"
        aria-label="Gergely Horvath en GitHub (ábrese nunha nova lapela)"
      >
        Gergely Horvath
      </a>
    </div>
  </footer>
</template>

<script setup>
import { useauthStore } from "../store/authStore.js";

const authStore = useauthStore(); // para mostrar Rexistro só sen sesión
</script>
