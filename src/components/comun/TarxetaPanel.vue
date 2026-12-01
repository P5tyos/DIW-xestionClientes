<template>
  <!-- panel/tarxeta da guía de estilo (vidro líquido), con marxe interior de 16 px no móbil e 32 px desde md.
       Dúas variantes (clases en style.css):
       - "pilula" (por defecto): crema case opaco, para que o texto se lea ben enriba
       - "vidro": vidro case transparente co aro brillante; o texto vai dentro en píldoras (pilula), nunca directo enriba
       O contido vai no <slot />. Clases extra (ex: class="text-center") engádense ás de aquí -->
  <component
    :is="etiqueta"
    :class="[variantes[variante], 'p-4 md:p-8']"
  >
    <slot />
  </component>
</template>

<script setup>
defineProps({
  // etiqueta HTML do panel: "section" por defecto ("div", "article"… segundo o contido)
  etiqueta: { type: String, default: "section" },
  // aspecto: "pilula" (crema, por defecto) ou "vidro" (transparente)
  variante: { type: String, default: "pilula" },
});

// clases de cada variante (escritas enteiras para que Tailwind as atope)
const variantes = {
  pilula: "pilula",
  vidro: "panel-vidro",
};
</script>
