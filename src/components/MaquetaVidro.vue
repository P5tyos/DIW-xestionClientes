<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<!-- eslint-disable vue/html-self-closing -->
<template>
  <!-- FOLLA DE ESTILO VIVA do vidro líquido. Ruta /maqueta, sen ligazón no menú.
       Usa os mesmos compoñentes de comun/ e as mesmas clases ca a app, así sempre mostra o aspecto real.
       Páxina estática: datos de exemplo, sen chamadas á API (as alertas ábrense cos botóns de proba) -->
  <div class="flex w-full flex-col gap-12 px-4 py-8 md:px-8 md:py-12">
    <header class="pilula mx-auto max-w-3xl px-6 py-4 text-center">
      <h1 class="text-2xl font-semibold text-titulo md:text-4xl">Folla de estilo: vidro líquido</h1>
      <p class="mt-2 text-sm">
        Todos os elementos da app nunha páxina. Taboleiro 1: unha pantalla de xestión. Taboleiro 2: cada elemento por separado.
        Valores e regras en GUIA-ESTILO.md.
      </p>
    </header>

    <!-- ===================== TABOLEIRO 1: pantalla de xestión ===================== -->
    <section aria-labelledby="taboleiro-1" class="flex flex-col gap-6">
      <h2 id="taboleiro-1" class="pilula self-center px-5 py-2 text-xl font-semibold text-titulo">1 · Pantalla de xestión</h2>

      <TarxetaPanel etiqueta="div" variante="vidro">
        <TituloSeccion><Users class="size-5" aria-hidden="true" /> Xestión de pacientes</TituloSeccion>

        <form class="pilula mb-8 flex flex-col gap-4 p-4 md:p-6" @submit.prevent>
          <div class="flex flex-col gap-4 md:flex-row">
            <CampoFormulario id="m-dni" etiqueta="DNI/NIE" obrigatorio erro class="md:w-auto" v-slot="{ clases }">
              <input id="m-dni" value="1234567" :class="[clases, 'text-center md:w-36']" aria-invalid="true" aria-describedby="m-dni-erro" />
              <BotonAccion variante="icona" class="shrink-0" aria-label="Buscar paciente por DNI"><Search class="size-5" aria-hidden="true" /></BotonAccion>
              <BotonAccion variante="icona" class="shrink-0" aria-label="Limpar formulario"><BrushCleaning class="size-5" aria-hidden="true" /></BotonAccion>
            </CampoFormulario>
            <CampoFormulario id="m-apelido" etiqueta="Apelido" obrigatorio class="md:flex-1" v-slot="{ clases }">
              <input id="m-apelido" value="Pérez Rial" :class="clases" />
            </CampoFormulario>
            <CampoFormulario id="m-nome" etiqueta="Nome" obrigatorio class="md:flex-1" v-slot="{ clases }">
              <input id="m-nome" value="Ana" :class="clases" />
            </CampoFormulario>
          </div>
          <div class="flex flex-col gap-4 md:flex-row">
            <CampoFormulario id="m-data" etiqueta="Fecha nacemento" class="md:w-44" v-slot="{ clases }">
              <input id="m-data" type="date" value="1990-05-14" :class="[clases, 'text-center']" />
            </CampoFormulario>
            <CampoFormulario id="m-correo" etiqueta="Correo" class="md:flex-1" v-slot="{ clases }">
              <input id="m-correo" type="email" placeholder="usuario@exemplo.com" :class="clases" />
            </CampoFormulario>
            <CampoFormulario id="m-provincia" etiqueta="Provincia" class="md:w-60" v-slot="{ clases }">
              <select id="m-provincia" :class="clases">
                <option>Pontevedra</option>
                <option>A Coruña</option>
              </select>
            </CampoFormulario>
          </div>

          <div class="flex flex-col items-center gap-4">
            <label class="flex items-start gap-2">
              <input type="checkbox" checked class="mt-1 size-5 shrink-0 accent-acento" />
              <span>Acceptar a <a href="#" class="underline" @click.prevent>Politica de privacidade e confidencialidade.</a></span>
            </label>
            <CaixaErros>
              <p id="m-dni-erro">DNI/NIE non válido. Exemplo: 12345678Z ou X1234567L</p>
            </CaixaErros>
            <div class="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center md:gap-4">
              <BotonAccion tipo="submit" class="w-full md:w-27">Gardar</BotonAccion>
              <BotonAccion variante="secundario" class="w-full md:w-27">Limpiar</BotonAccion>
              <BotonAccion variante="perigo" class="w-full md:w-27">Eliminar</BotonAccion>
            </div>
          </div>
        </form>

        <TituloSeccion>
          <ClipboardList class="size-5" aria-hidden="true" /> Listaxe de pacientes
          <template #accion>
            <BotonAccion variante="secundario"><Printer class="size-5" aria-hidden="true" /> PDF</BotonAccion>
          </template>
        </TituloSeccion>
        <div class="pilula overflow-x-auto p-2">
          <table class="w-full border-collapse text-sm">
            <caption class="sr-only">Pacientes de exemplo</caption>
            <thead class="bg-acento-suave text-titulo">
              <tr>
                <th v-for="c in ['DNI/NIE', 'Apelido', 'Nome', 'Teléfono', 'Accións']" :key="c" scope="col" class="border border-acento-claro p-3 font-semibold">{{ c }}</th>
              </tr>
            </thead>
            <tbody>
              <!-- a segunda fila fai de "paciente cargado no formulario" (banda) -->
              <tr v-for="(p, i) in pacientes" :key="p.dni" :class="i === 1 ? 'bg-banda' : 'bg-white hover:bg-acento-suave'">
                <td class="border border-acento-claro p-3 text-center">{{ p.dni }}</td>
                <td class="border border-acento-claro p-3">{{ p.apelido }}</td>
                <td class="border border-acento-claro p-3">{{ p.nome }}</td>
                <td class="border border-acento-claro p-3 text-center">{{ p.telefono }}</td>
                <td class="border border-acento-claro p-1.5">
                  <div class="flex justify-center gap-2">
                    <BotonAccion variante="icona" :aria-label="`Editar a ${p.nome}`"><Pencil class="size-4" aria-hidden="true" /></BotonAccion>
                    <BotonAccion variante="icona-perigo" :aria-label="`Eliminar a ${p.nome}`"><Trash2 class="size-4" aria-hidden="true" /></BotonAccion>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </TarxetaPanel>
    </section>

    <!-- ===================== TABOLEIRO 2: cada elemento ===================== -->
    <section aria-labelledby="taboleiro-2" class="flex flex-col gap-6">
      <h2 id="taboleiro-2" class="pilula self-center px-5 py-2 text-xl font-semibold text-titulo">2 · Todos os elementos</h2>

      <TarxetaPanel etiqueta="div" variante="vidro" class="grid gap-6 md:grid-cols-2">
        <!-- botóns (BotonAccion) -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Botóns</h3>
          <div class="flex flex-wrap items-center gap-4">
            <BotonAccion>Principal</BotonAccion>
            <BotonAccion variante="secundario"><Printer class="size-5" aria-hidden="true" /> Secundario</BotonAccion>
            <BotonAccion variante="perigo">Perigo</BotonAccion>
            <BotonAccion variante="icona" aria-label="Icona"><Search class="size-5" aria-hidden="true" /></BotonAccion>
            <BotonAccion variante="icona-perigo" aria-label="Icona de borrar"><Trash2 class="size-5" aria-hidden="true" /></BotonAccion>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <BotonAccion disabled>Desactivado</BotonAccion>
            <BotonAccion variante="secundario" disabled>Desactivado</BotonAccion>
            <BotonAccion variante="perigo" disabled>Desactivado</BotonAccion>
          </div>
          <p class="text-sm">Pasa o rato, mantén premido e preme Tab para ver hover, premido e foco.</p>
        </div>

        <!-- campos (CampoFormulario) -->
        <div class="pilula flex flex-col gap-3 p-5">
          <h3 class="font-semibold text-titulo">Campos</h3>
          <CampoFormulario id="e-normal" etiqueta="Normal" v-slot="{ clases }">
            <input id="e-normal" placeholder="Escribe aquí" :class="clases" />
          </CampoFormulario>
          <CampoFormulario id="e-erro" etiqueta="Con erro" obrigatorio erro v-slot="{ clases }">
            <input id="e-erro" value="61234" :class="clases" aria-invalid="true" />
          </CampoFormulario>
          <CampoFormulario id="e-desact" etiqueta="Desactivado" v-slot="{ clases }">
            <input id="e-desact" value="64f1c2a9e7" disabled :class="[clases, 'text-center']" />
          </CampoFormulario>
          <!-- textarea: as súas propias clases, coma en Citas -->
          <CampoFormulario id="e-texto" etiqueta="Área de texto">
            <textarea
              id="e-texto"
              rows="3"
              class="campo-vidro w-full resize-y rounded-2xl! border border-borde bg-white px-4 py-2 text-base focus:border-acento focus:ring-3 focus:ring-acento-claro focus:outline-none"
            >Diagnóstico de exemplo</textarea>
          </CampoFormulario>
        </div>

        <!-- caixas de selección, radios e interruptor -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Selección</h3>
          <label class="flex items-center gap-2"><input type="checkbox" checked class="size-5 accent-acento" /> Mostrar todas as citas</label>
          <fieldset class="flex flex-wrap gap-4">
            <legend class="mb-2 text-sm font-semibold text-titulo">Colexiado</legend>
            <label class="flex items-center gap-2"><input type="radio" name="e-colex" checked class="size-5 accent-acento" /> Si</label>
            <label class="flex items-center gap-2"><input type="radio" name="e-colex" class="size-5 accent-acento" /> Non</label>
          </fieldset>
          <!-- interruptor (para máis adiante): un botón con role="switch" -->
          <button
            type="button"
            role="switch"
            :aria-checked="interruptor"
            class="flex items-center gap-3 self-start rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco"
            @click="interruptor = !interruptor"
          >
            <span class="flex h-7 w-12 items-center rounded-full p-1" :class="interruptor ? 'gel-acento' : 'vidro-boton'">
              <span class="size-5 rounded-full bg-white shadow-md transition-transform" :class="interruptor ? 'translate-x-5' : ''"></span>
            </span>
            Lembrar a sesión
          </button>
        </div>

        <!-- lapelas, chips e tarxeta escollida -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Lapelas, chips e escollido</h3>
          <div role="tablist" aria-label="Exemplo de lapelas" class="vidro-boton flex self-start p-1">
            <button
              v-for="l in lapelas"
              :key="l"
              type="button"
              role="tab"
              :aria-selected="lapela === l"
              class="h-10 rounded-full px-4 text-sm font-semibold focus-visible:outline-3 focus-visible:outline-foco"
              :class="lapela === l ? 'gel-acento' : 'text-titulo'"
              @click="lapela = l"
            >
              {{ l }}
            </button>
          </div>
          <div class="flex flex-wrap gap-2">
            <span v-for="c in ['Cardioloxía', 'Pediatría', 'Dermatoloxía']" :key="c" class="vidro-boton px-3 py-1 text-sm text-titulo">{{ c }}</span>
          </div>
          <!-- tarxetas altas coma os días da Axenda: a escollida cun marco verde grosso (non o xel) -->
          <div class="grid grid-cols-2 gap-2">
            <button type="button" class="vidro-boton rounded-2xl! p-2 text-center text-titulo">
              <span class="block font-semibold">30/11</span><span class="block text-sm">2 citas</span>
            </button>
            <button type="button" aria-pressed="true" class="vidro-boton rounded-2xl! border-2! border-acento! p-2 text-center text-titulo">
              <span class="block font-semibold">01/12</span><span class="block text-sm">Escollido</span>
            </button>
          </div>
        </div>

        <!-- estado da cita e axuda de Gardar -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Estado da cita e axuda</h3>
          <div class="flex flex-wrap gap-2 text-sm font-semibold">
            <span class="rounded-full border border-borde bg-white px-3 py-1">Pendente</span>
            <span class="rounded-full bg-acento-suave px-3 py-1 text-titulo ring-1 ring-acento-claro">Realizada</span>
            <span class="rounded-full bg-perigo-suave px-3 py-1 text-perigo">Cancelada</span>
            <span class="rounded-full bg-desactivado px-3 py-1 text-texto-desactivado">Borrada</span>
          </div>
          <!-- tooltip de Gardar (aquí sempre visible para velo) -->
          <span class="self-start rounded-xl bg-titulo px-3 py-2 text-sm text-white">Para gardar falta: DNI, Teléfono</span>
        </div>

        <!-- avisos e estados baleiro / cargando -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Avisos e estados</h3>
          <p class="flex items-center gap-2 rounded-2xl border border-acento bg-acento-suave px-4 py-2 text-sm">
            <Info class="size-5 shrink-0 text-titulo" aria-hidden="true" />
            <span><strong class="font-semibold text-titulo">Importante:</strong> aviso destacado, coma en Política.</span>
          </p>
          <p class="flex items-center gap-2 text-sm"><Inbox class="size-5 text-acento" aria-hidden="true" /> Non hai citas para este día.</p>
          <p class="flex items-center gap-2 text-sm" role="status">
            <LoaderCircle class="size-5 text-acento motion-safe:animate-spin" aria-hidden="true" /> Cargando…
          </p>
        </div>

        <!-- alertas: abren as alertas reais de utils/alertas.js -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Alertas (SweetAlert)</h3>
          <div class="flex flex-wrap gap-3">
            <BotonAccion variante="secundario" @click="alertaExito('Paciente gardado.')">Éxito</BotonAccion>
            <BotonAccion variante="secundario" @click="alertaError('Non se puido cargar a lista.')">Erro</BotonAccion>
            <BotonAccion variante="secundario" @click="alertaInfo('Aínda non está dispoñible.')">Info</BotonAccion>
            <BotonAccion variante="secundario" @click="alertaConfirmacion('Seguro que queres modificar?')">Pregunta</BotonAccion>
            <BotonAccion variante="secundario" @click="alertaEliminar('Seguro que queres eliminar?')">Eliminar</BotonAccion>
          </div>
        </div>

        <!-- tarxeta de servizo (Servicios médicos) -->
        <button type="button" class="pilula overflow-hidden text-left transition hover:shadow-xl motion-safe:hover:-translate-y-1">
          <img src="/img/servizos/presencial.webp" alt="" width="600" height="400" class="h-40 w-full object-cover" />
          <span class="block p-4">
            <span class="block text-lg font-semibold text-titulo">Consulta médica</span>
            <span class="block text-sm">Tarxeta de servizo, coma en Servicios médicos</span>
          </span>
        </button>

        <!-- tarxeta irisada (aínda sen usar na app; como moito unha por pantalla) -->
        <article class="tarxeta-iris flex flex-col justify-center gap-2 p-6">
          <CalendarDays class="size-8 text-titulo" aria-hidden="true" />
          <h3 class="text-2xl font-semibold text-titulo">Citas de hoxe: 12</h3>
          <p class="text-titulo">Tarxeta destacada (irisada). Como moito unha por pantalla.</p>
        </article>
      </TarxetaPanel>
    </section>
  </div>
</template>

<script setup>
/* ==================== Zona de declaracións ==================== */
import { ref } from "vue";
import {
  Users, ClipboardList, Search, BrushCleaning, Pencil, Trash2, Printer, Info, Inbox, LoaderCircle, CalendarDays,
} from "lucide-vue-next";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import CampoFormulario from "./comun/CampoFormulario.vue";
import BotonAccion from "./comun/BotonAccion.vue";
import CaixaErros from "./comun/CaixaErros.vue";
import { alertaExito, alertaError, alertaInfo, alertaConfirmacion, alertaEliminar } from "../utils/alertas.js";

// estado dos exemplos interactivos
const interruptor = ref(true);
const lapelas = ["Hoxe", "Semana", "Mes"];
const lapela = ref("Hoxe");

// datos de exemplo para a táboa (inventados)
const pacientes = [
  { dni: "12345678Z", apelido: "Pérez Rial", nome: "Ana", telefono: "612345678" },
  { dni: "X1234567L", apelido: "Souto Vilar", nome: "Brais", telefono: "698765432" },
  { dni: "87654321X", apelido: "Iglesias Mato", nome: "Uxía", telefono: "711223344" },
];
</script>
