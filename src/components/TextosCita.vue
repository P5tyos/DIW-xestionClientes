<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<template>
  <!-- motivo, diagnóstico e tratamento dunha cita (Área persoal): pechados ocupan unha liña cada un, con "…" se non caben.
       Un clic nos textos (ou no botón da frecha) ábreos enteiros; outro clic péchaos.
       O clic do botón tamén chega aquí (sobe ata este div), por iso o botón non ten o seu propio @click.
       No móbil a frecha vai na liña de "Diagnóstico" (absolute, arriba á dereita), así os textos usan todo o ancho;
       desde md vai nunha columna propia á dereita (flex) -->
  <div
    class="relative border-t border-acento-claro pt-3 md:flex md:items-start md:gap-4"
    :class="longo ? 'cursor-pointer' : ''"
    @click="alternar"
  >
    <dl ref="lista" class="grid min-w-0 flex-1 grid-cols-1 gap-3 text-sm md:grid-cols-3 md:gap-6">
      <div v-for="(texto, i) in textos" :key="texto.nome" class="min-w-0">
        <!-- móbil, coa frecha: a primeira etiqueta ten o alto da frecha (44 px) e deixa sitio á dereita para ela -->
        <dt class="font-semibold text-titulo" :class="i === 0 && longo ? 'flex min-h-11 items-center pr-14 md:block md:min-h-0 md:pr-0' : ''">{{ texto.nome }}</dt>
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
      class="absolute top-3 right-0 shrink-0 md:static"
      :title="aberto ? 'Ver menos' : 'Ver máis'"
      :aria-label="`Motivo, diagnóstico e tratamento completos da ${cita}`"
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

import { ref, computed, watch, nextTick } from "vue";
import { ChevronDown } from "lucide-vue-next";
import BotonAccion from "./comun/BotonAccion.vue";
import { usePregable } from "../utils/pregable.js";

const props = defineProps({
  motivo: { type: String, default: "" },
  diagnostico: { type: String, default: "" },
  tratamento: { type: String, default: "" },
  cita: { type: String, required: true }, // "cita do 04/12/2026 ás 10:30", para os lectores de pantalla
});

const lista = ref(null); // o <dl>, para medir os textos
// aberto, recortado ("…") e longo (hai algo máis que ler); alternar abre ou pecha (utils/pregable.js)
const { aberto, recortado, longo, medir, alternar } = usePregable(lista);

const textos = computed(() => [
  { nome: "Motivo", valor: props.motivo },
  { nome: "Diagnóstico", valor: props.diagnostico },
  { nome: "Tratamento", valor: props.tratamento },
]);

/// Zona de ciclo de vida

// se o texto cambia (ex.: o doutor engade o diagnóstico), volvemos medir cando xa se ve o novo
watch(textos, () => nextTick(medir));
</script>
