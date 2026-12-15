<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <!-- un texto longo nunha cela da táboa de Citas: pechado ocupa unha liña con "…"; un clic (no texto ou na frecha)
       ábreo enteiro e outro péchao. O clic da frecha tamén chega aquí (sobe ata este div).
       w-0 min-w-full: o texto non conta para o ancho da columna (se non, medría ata o ancho da liña máis longa
       e a táboa sairía da pantalla); a columna colle o espazo que sobra (o mínimo pono a táboa, min-w-30) -->
  <div ref="raiz" class="flex w-0 min-w-full items-start gap-1" :class="longo ? 'cursor-pointer' : ''" @click="alternar">
    <!-- animación da altura: a fila da grella pasa de 0fr a 1fr; min-h-5 = unha liña -->
    <div
      class="grid min-w-0 flex-1 transition-[grid-template-rows] duration-400 ease-in-out motion-reduce:transition-none"
      :class="aberto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
    >
      <span class="min-h-5 overflow-hidden wrap-anywhere whitespace-pre-line" :class="recortado ? 'line-clamp-1' : ''" data-texto>{{ texto }}</span>
    </div>
    <!-- frecha pequena (a cela é estreita): só se hai algo máis que ler; xira ao abrir -->
    <button
      v-if="longo"
      type="button"
      class="flex size-6 shrink-0 items-center justify-center rounded-full text-titulo hover:bg-acento-suave"
      :title="aberto ? 'Ver menos' : 'Ver máis'"
      :aria-label="`${nome} completo`"
      :aria-expanded="aberto"
    >
      <ChevronDown class="size-4 transition-transform duration-400 motion-reduce:transition-none" :class="aberto ? 'rotate-180' : ''" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup>
/// Zona de declaracións

import { ref, watch, nextTick } from "vue";
import { ChevronDown } from "lucide-vue-next";
import { usePregable } from "../utils/pregable.js";

const props = defineProps({
  texto: { type: String, default: "" },
  nome: { type: String, required: true }, // "Diagnóstico da cita do …", para os lectores de pantalla
});

const raiz = ref(null);
// aberto, recortado ("…") e longo (hai algo máis que ler); alternar abre ou pecha (utils/pregable.js)
const { aberto, recortado, longo, medir, alternar } = usePregable(raiz);

/// Zona de ciclo de vida

// se o texto cambia (ex.: despois de gardar a cita), volvemos medir cando xa se ve o novo
watch(() => props.texto, () => nextTick(medir));
</script>
