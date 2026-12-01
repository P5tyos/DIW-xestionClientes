<template>
  <!-- botón da guía de estilo. Con "to" é unha ligazón a outra páxina (RouterLink) co aspecto dun botón;
       sen "to" é un <button> normal. Atributos como disabled, title ou @click pasan solos ao elemento -->
  <component
    :is="to ? RouterLink : 'button'"
    :to="to"
    :type="to ? undefined : tipo"
    :class="[base, variantes[variante]]"
  >
    <slot />
  </component>
</template>

<script setup>
import { RouterLink } from "vue-router";

defineProps({
  // aspecto: "principal" (Gardar), "secundario" (Limpiar, PDF), "perigo" (Eliminar), "icona" (🔍 🧹 ✏️),
  // "icona-perigo" (🗑️ das táboas)
  variante: { type: String, default: "principal" },
  // se se indica, o botón é unha ligazón a esa ruta
  to: { type: [String, Object], default: null },
  // tipo do <button>: "button" por defecto (non envía formularios); "submit" para Gardar
  tipo: { type: String, default: "button" },
});

// clases comúns: 44 px de alto no móbil e 40 px desde md, foco visible e aspecto de desactivado.
// Sen rounded-md: a forma de píldora, as sombras e o efecto ao premer veñen das clases de vidro (style.css)
const base =
  "inline-flex h-11 items-center justify-center gap-2 text-base font-semibold no-underline md:h-10 " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco " +
  "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-desactivado disabled:text-texto-desactivado";

// clases de cada variante (escritas enteiras: Tailwind só xera as clases que atopa completas no código).
// Estilo vidro líquido: xel verde só para a acción principal, xel vermello para Eliminar, o resto vidro crema.
// O hover, o premido (:active) e o desactivado de cada clase de vidro están en style.css
const variantes = {
  principal: "px-5 gel-acento",
  secundario: "px-5 vidro-boton text-acento",
  perigo: "px-5 gel-perigo",
  icona: "size-11 md:size-10 vidro-boton text-titulo",
  // icona de borrar: igual, coa icona en vermello
  "icona-perigo": "size-11 md:size-10 vidro-boton text-perigo",
};
</script>
