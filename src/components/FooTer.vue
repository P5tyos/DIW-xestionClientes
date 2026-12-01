<template>
  <!-- pé de páxina (vidro líquido): barra crema esmerillada coma o menú, cunha liña verde arriba.
       Ligazóns en verde escuro (titulo, 7:1 sobre o crema), subliñadas; ao pasar o rato, en acento -->
  <!-- desde md o pé queda fixo abaixo (sticky bottom-0) e a páxina pasa por debaixo; no móbil vai despois do contido -->
  <footer class="barra-vidro mt-12 border-t-2 border-acento-claro px-4 py-3 text-sm md:sticky md:bottom-0 md:z-20">
    <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
      <RouterLink
        to="/avisolegal"
        class="text-titulo underline hover:text-acento"
      >
        Aviso Legal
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
