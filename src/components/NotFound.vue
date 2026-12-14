<template>
  <div class="w-full px-4 py-8 md:px-8 md:py-12">
    <!-- estilo vidro líquido: panel de vidro transparente co contido nunha píldora crema -->
    <TarxetaPanel variante="vidro" class="mx-auto max-w-2xl">
      <div class="pilula flex flex-col items-center gap-4 p-4 text-center md:p-8">
        <h1 class="text-2xl font-semibold text-titulo">A páxina que buscas non se encontra.</h1>
        <p>Por favor, comproba a URL ou volve á páxina de inicio.</p>
        <!-- a imaxe ocupa como moito 384 px (max-w-sm) e encolle no móbil; esquinas redondeadas coma os paneis -->
        <img src="../assets/404.webp" alt="404 Not Found" class="w-full max-w-sm rounded-2xl" />
        <!-- o texto di "volve á páxina de inicio": aquí está a forma de facelo -->
        <BotonAccion to="/">Volver ao inicio</BotonAccion>
      </div>
    </TarxetaPanel>
  </div>
</template>

<script setup>
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import BotonAccion from "./comun/BotonAccion.vue";
</script>
