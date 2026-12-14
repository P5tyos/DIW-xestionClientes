<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<template>
  <!-- diagnóstico e tratamento dunha cita (Área persoal): pechados ocupan unha liña cada un, con "…" se non caben.
       Un clic nos textos (ou no botón da frecha) ábreos enteiros; outro clic péchaos.
       O clic do botón tamén chega aquí (sobe ata este div), por iso o botón non ten o seu propio @click -->
  <div
    class="flex items-start gap-4 border-t border-acento-claro pt-3"
    :class="longo ? 'cursor-pointer' : ''"
    @click="alternar"
  >
    <dl ref="lista" class="grid min-w-0 flex-1 grid-cols-1 gap-3 text-sm md:grid-cols-2 md:gap-6">
      <div v-for="texto in textos" :key="texto.nome" class="min-w-0">
        <dt class="font-semibold text-titulo">{{ texto.nome }}</dt>
        <!-- animación da altura: a fila da grella pasa de 0fr a 1fr (a altura do texto enteiro, sen ter que calculala);
             min-h-5 = unha liña, o que queda á vista ao pechar. Sen animación con "movemento reducido" -->
        <dd
          class="grid transition-[grid-template-rows] duration-400 ease-in-out motion-reduce:transition-none"
          :class="aberto ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
        >
          <!-- line-clamp-1: corta nunha liña con "…"; whitespace-pre-line: respecta os saltos de liña do doutor -->
          <span class="min-h-5 overflow-hidden wrap-anywhere whitespace-pre-line" :class="recortado ? 'line-clamp-1' : ''" data-texto>{{ texto.valor || "—" }}</span>
        </dd>
      </div>
    </dl>
    <!-- a frecha só sae se hai algo máis que ler; xira ao abrir -->
    <BotonAccion
      v-if="longo"
      variante="icona"
      class="shrink-0"
      :title="aberto ? 'Ver menos' : 'Ver máis'"
      :aria-label="`Diagnóstico e tratamento completos da ${cita}`"
      :aria-expanded="aberto"
    >
      <ChevronDown class="size-5 transition-transform duration-400 motion-reduce:transition-none" :class="aberto ? 'rotate-180' : ''" aria-hidden="true" />
    </BotonAccion>
    <!-- sen frecha: oco do mesmo ancho, para que as columnas coincidan en todas as tarxetas -->
    <span v-else class="hidden w-10 shrink-0 md:block" aria-hidden="true" />
  </div>
</template>

<script setup>
/// Zona de declaracións

import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { ChevronDown } from "lucide-vue-next";
import BotonAccion from "./comun/BotonAccion.vue";

const props = defineProps({
  diagnostico: { type: String, default: "" },
  tratamento: { type: String, default: "" },
  cita: { type: String, required: true }, // "cita do 04/12/2026 ás 10:30", para os lectores de pantalla
});

const DURACION_MS = 400; // a mesma ca duration-400 do template

const lista = ref(null); // o <dl>, para medir os textos
const aberto = ref(false); // true = textos enteiros
const recortado = ref(true); // true = unha liña con "…"
const longo = ref(false); // true se algún texto non cabe nunha liña (só entón se pode abrir)

const textos = computed(() => [
  { nome: "Diagnóstico", valor: props.diagnostico },
  { nome: "Tratamento", valor: props.tratamento },
]);

/// Zona de ciclo de vida

// mide ao empezar e cada vez que cambia o ancho (ex.: xirar o móbil): o que cabe no escritorio pode non caber no móbil
let observador = null;
let temporizador = null;
onMounted(() => {
  observador = new ResizeObserver(medir);
  observador.observe(lista.value);
});
onBeforeUnmount(() => {
  observador.disconnect();
  clearTimeout(temporizador);
});

/// Zona de métodos ou funcións

// hai texto agochado? Só se pode saber cos textos recortados (abertos vense enteiros)
function medir() {
  if (!recortado.value || !lista.value) return;
  longo.value = [...lista.value.querySelectorAll("[data-texto]")].some((t) => t.scrollHeight > t.clientHeight + 1);
}

// abre ou pecha os dous textos
function alternar(evento) {
  if (!longo.value) return;
  // está seleccionando texto para copialo: non pechar (o botón da frecha pecha sempre)
  if (aberto.value && !evento.target.closest("button") && window.getSelection()?.toString()) return;
  clearTimeout(temporizador);
  aberto.value = !aberto.value;
  if (aberto.value) {
    recortado.value = false;
  } else {
    // o "…" volve ao rematar a animación: antes, o texto cortaríase de golpe
    temporizador = setTimeout(() => {
      recortado.value = true;
    }, DURACION_MS);
  }
}
</script>
