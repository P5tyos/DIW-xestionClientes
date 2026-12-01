<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<!-- eslint-disable vue/html-self-closing -->
<template>
  <!-- MAQUETA DO ESTILO "VIDRO LÍQUIDO" (proba, fase 1). Ruta /maqueta, sen ligazón no menú.
       Páxina estática: datos de exemplo, sen chamadas á API. Usa as clases @utility do final de style.css
       e non os compoñentes de comun/, así o resto da app non cambia ata que aprobemos o estilo -->
  <div class="flex flex-col gap-12 px-2 py-6 md:px-0">
    <!-- fondo fixo e nítido só para esta páxina (tapa o fondo do body) -->
    <div class="fondo-vidro" aria-hidden="true"></div>

    <header class="pilula mx-auto max-w-3xl px-6 py-4 text-center">
      <h1 class="text-2xl font-semibold text-titulo md:text-4xl">Maqueta: vidro líquido</h1>
      <p class="mt-2 text-sm">
        Proba de estilo coa paleta verde. Taboleiro 1: unha pantalla real. Taboleiro 2: todos os elementos.
        Desprázate para ver que o fondo queda fixo.
      </p>
    </header>

    <!-- ===================== TABOLEIRO 1: pantalla real ===================== -->
    <section aria-labelledby="taboleiro-1" class="flex flex-col gap-6">
      <h2 id="taboleiro-1" class="pilula self-center px-5 py-2 text-xl font-semibold text-titulo">1 · Xestión de pacientes</h2>

      <!-- menú de mostra: barra de vidro esmerillado (no real é a barra verde) -->
      <nav class="barra-vidro flex flex-wrap items-center justify-between gap-2 rounded-full px-6 py-2" aria-label="Menú de mostra">
        <span class="font-semibold text-titulo">Sanidad Teis</span>
        <ul class="flex flex-wrap gap-4 text-sm font-semibold">
          <li><a href="#" class="text-titulo no-underline" @click.prevent>Inicio</a></li>
          <li><a href="#" class="border-b-4 border-acento text-titulo no-underline" aria-current="page" @click.prevent>Pacientes</a></li>
          <li><a href="#" class="text-titulo no-underline" @click.prevent>Doctores</a></li>
          <li><a href="#" class="text-titulo no-underline" @click.prevent>Citas</a></li>
        </ul>
      </nav>

      <div class="panel-vidro flex flex-col gap-6 p-4 md:p-8">
        <!-- título de sección: píldora en vez da banda verde -->
        <h3 class="pilula flex items-center justify-center gap-2 py-2 text-xl font-semibold text-titulo">
          <Users class="size-5" aria-hidden="true" /> Xestión de pacientes
        </h3>

        <!-- formulario: as etiquetas van sobre branco (píldora grande), non directas sobre o vidro -->
        <form class="pilula flex flex-col gap-4 p-4 md:p-6" @submit.prevent>
          <div class="flex flex-col gap-4 md:flex-row">
            <div class="flex flex-col gap-1">
              <label for="m-dni" class="text-sm font-semibold text-titulo">DNI/NIE<span class="ml-0.5 text-perigo" aria-hidden="true">*</span></label>
              <div class="flex items-center gap-2">
                <input id="m-dni" value="1234567" :class="[campoErro, 'text-center md:w-36']" aria-invalid="true" aria-describedby="m-dni-erro" />
                <button type="button" :class="[boton, iconaVidro]" aria-label="Buscar paciente por DNI"><Search class="size-5" aria-hidden="true" /></button>
                <button type="button" :class="[boton, iconaVidro]" aria-label="Limpar formulario"><BrushCleaning class="size-5" aria-hidden="true" /></button>
              </div>
            </div>
            <div class="flex flex-col gap-1 md:flex-1">
              <label for="m-apelido" class="text-sm font-semibold text-titulo">Apelido<span class="ml-0.5 text-perigo" aria-hidden="true">*</span></label>
              <input id="m-apelido" value="Pérez Rial" :class="campo" />
            </div>
            <div class="flex flex-col gap-1 md:flex-1">
              <label for="m-nome" class="text-sm font-semibold text-titulo">Nome<span class="ml-0.5 text-perigo" aria-hidden="true">*</span></label>
              <input id="m-nome" value="Ana" :class="campo" />
            </div>
          </div>
          <div class="flex flex-col gap-4 md:flex-row">
            <div class="flex flex-col gap-1 md:w-44">
              <label for="m-data" class="text-sm font-semibold text-titulo">Fecha nacemento</label>
              <input id="m-data" type="date" value="1990-05-14" :class="[campo, 'text-center']" />
            </div>
            <div class="flex flex-col gap-1 md:flex-1">
              <label for="m-correo" class="text-sm font-semibold text-titulo">Correo</label>
              <input id="m-correo" type="email" placeholder="usuario@exemplo.com" :class="campo" />
            </div>
            <div class="flex flex-col gap-1 md:w-60">
              <label for="m-provincia" class="text-sm font-semibold text-titulo">Provincia</label>
              <select id="m-provincia" :class="campo">
                <option>Pontevedra</option>
                <option>A Coruña</option>
              </select>
            </div>
          </div>

          <div class="flex flex-col items-center gap-4">
            <label class="flex items-start gap-2">
              <input type="checkbox" checked class="mt-1 size-5 shrink-0 accent-acento" />
              <span>Acceptar a <a href="#" class="underline" @click.prevent>Politica de privacidade e confidencialidade.</a></span>
            </label>
            <div class="w-full max-w-2xl rounded-2xl border-l-4 border-perigo bg-perigo-suave px-4 py-2 text-sm text-perigo">
              <p id="m-dni-erro">DNI/NIE non válido. Exemplo: 12345678Z ou X1234567L</p>
            </div>
          </div>
        </form>

        <!-- botóns sobre o vidro: os xeles non precisan fondo branco -->
        <div class="flex w-full flex-col gap-3 md:w-auto md:flex-row md:justify-center md:gap-4">
          <button type="submit" :class="[boton, 'gel-acento w-full md:w-27']">Gardar</button>
          <button type="button" :class="[boton, 'vidro-boton w-full text-acento md:w-27']">Limpiar</button>
          <button type="button" :class="[boton, 'gel-perigo w-full md:w-27']">Eliminar</button>
        </div>

        <h3 class="pilula flex items-center justify-center gap-2 py-2 text-xl font-semibold text-titulo">
          <ClipboardList class="size-5" aria-hidden="true" /> Listaxe de pacientes
        </h3>
        <div class="pilula overflow-x-auto p-2">
          <table class="w-full text-sm">
            <thead>
              <tr>
                <th v-for="c in ['DNI', 'Apelido', 'Nome', 'Teléfono', 'Accións']" :key="c" class="border-b-2 border-acento-claro p-3 font-semibold text-titulo">{{ c }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in pacientes" :key="p.dni" class="hover:bg-crema">
                <td class="border-b border-acento-claro p-3 text-center">{{ p.dni }}</td>
                <td class="border-b border-acento-claro p-3">{{ p.apelido }}</td>
                <td class="border-b border-acento-claro p-3">{{ p.nome }}</td>
                <td class="border-b border-acento-claro p-3 text-center">{{ p.telefono }}</td>
                <td class="border-b border-acento-claro p-3">
                  <div class="flex justify-center gap-2">
                    <button type="button" :class="[boton, iconaVidro]" :aria-label="`Editar ${p.nome}`"><Pencil class="size-5" aria-hidden="true" /></button>
                    <button type="button" :class="[boton, iconaVidro, 'text-perigo']" :aria-label="`Eliminar ${p.nome}`"><Trash2 class="size-5" aria-hidden="true" /></button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- pé de mostra: tamén barra de vidro -->
      <footer class="barra-vidro rounded-full px-6 py-3 text-center text-sm">
        © 2026 Sanidad Teis — <a href="#" class="underline" @click.prevent>Aviso Legal</a>
      </footer>
    </section>

    <!-- ===================== TABOLEIRO 2: todos os elementos ===================== -->
    <section aria-labelledby="taboleiro-2" class="flex flex-col gap-6">
      <h2 id="taboleiro-2" class="pilula self-center px-5 py-2 text-xl font-semibold text-titulo">2 · Todos os elementos</h2>

      <div class="panel-vidro grid gap-6 p-4 md:grid-cols-2 md:p-8">
        <!-- botóns -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Botóns</h3>
          <div class="flex flex-wrap items-center gap-4">
            <button type="button" :class="[boton, 'gel-acento']">Principal</button>
            <button type="button" :class="[boton, 'vidro-boton text-acento']"><Printer class="size-5" aria-hidden="true" /> Secundario</button>
            <button type="button" :class="[boton, 'gel-perigo']">Perigo</button>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <button type="button" :class="[boton, iconaVidro]" aria-label="Icona"><Search class="size-5" aria-hidden="true" /></button>
            <button type="button" :class="[boton, iconaVidro, 'text-perigo']" aria-label="Icona de borrar"><Trash2 class="size-5" aria-hidden="true" /></button>
            <button type="button" disabled :class="[boton, 'gel-acento']">Desactivado</button>
            <button type="button" disabled :class="[boton, 'vidro-boton']">Desactivado</button>
          </div>
          <p class="text-sm">Preme Tab para ver o contorno de foco.</p>
        </div>

        <!-- campos -->
        <div class="pilula flex flex-col gap-3 p-5">
          <h3 class="font-semibold text-titulo">Campos</h3>
          <label for="e-normal" class="text-sm font-semibold text-titulo">Normal</label>
          <input id="e-normal" placeholder="Escribe aquí" :class="campo" />
          <label for="e-erro" class="text-sm font-semibold text-titulo">Con erro</label>
          <input id="e-erro" value="61234" :class="campoErro" aria-invalid="true" />
          <label for="e-desact" class="text-sm font-semibold text-titulo">Desactivado</label>
          <input id="e-desact" value="64f1c2a9e7" disabled :class="[campo, 'text-center']" />
          <label for="e-texto" class="text-sm font-semibold text-titulo">Área de texto</label>
          <textarea id="e-texto" rows="3" :class="[campo, 'h-auto! rounded-2xl! py-2']">Diagnóstico de exemplo</textarea>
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
          <!-- interruptor (futuro): un botón con role="switch" -->
          <button
            type="button"
            role="switch"
            :aria-checked="interruptor"
            class="flex items-center gap-3 self-start rounded-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco"
            @click="interruptor = !interruptor"
          >
            <span class="flex h-7 w-12 items-center rounded-full p-1 transition-colors" :class="interruptor ? 'gel-acento' : 'vidro-boton'">
              <span class="size-5 rounded-full bg-white shadow-md transition-transform" :class="interruptor ? 'translate-x-5' : ''"></span>
            </span>
            Lembrar a sesión
          </button>
        </div>

        <!-- lapelas e chips (futuro) -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Lapelas e chips</h3>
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
        </div>

        <!-- insignias de estado da cita -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Estado da cita</h3>
          <div class="flex flex-wrap gap-2 text-sm font-semibold">
            <span class="rounded-full border border-borde bg-white px-3 py-1">Pendente</span>
            <span class="rounded-full bg-acento-suave px-3 py-1 text-titulo ring-1 ring-acento-claro">Realizada</span>
            <span class="rounded-full bg-perigo-suave px-3 py-1 text-perigo">Cancelada</span>
            <span class="rounded-full bg-desactivado px-3 py-1 text-texto-desactivado">Borrada</span>
          </div>
          <!-- axuda de Gardar (o tooltip, aquí sempre visible para velo) -->
          <span class="self-start rounded-xl bg-titulo px-3 py-2 text-sm text-white">Para gardar falta: DNI, Teléfono</span>
        </div>

        <!-- aviso, baleiro e cargando -->
        <div class="pilula flex flex-col gap-4 p-5">
          <h3 class="font-semibold text-titulo">Avisos e estados</h3>
          <p class="flex items-center gap-2 rounded-2xl bg-acento-suave px-4 py-2 text-sm text-titulo">
            <Info class="size-5 shrink-0" aria-hidden="true" /> Selecciona un paciente para ver as súas citas.
          </p>
          <p class="flex items-center gap-2 text-sm"><Inbox class="size-5 text-acento" aria-hidden="true" /> Non hai citas para este día.</p>
          <p class="flex items-center gap-2 text-sm" role="status">
            <LoaderCircle class="size-5 text-acento motion-safe:animate-spin" aria-hidden="true" /> Cargando…
          </p>
        </div>

        <!-- tarxeta de servizo (Servicios médicos) -->
        <article class="pilula overflow-hidden">
          <img src="/img/servizos/presencial.webp" alt="" class="h-40 w-full object-cover" />
          <div class="p-5">
            <h3 class="text-2xl font-semibold text-titulo">Consulta presencial</h3>
            <p class="mt-1 text-sm">Tarxeta de servizo con foto, coma en Servicios médicos.</p>
          </div>
        </article>

        <!-- tarxeta irisada (como moito 1 por pantalla) -->
        <article class="tarxeta-iris flex flex-col justify-center gap-2 p-6">
          <CalendarDays class="size-8 text-titulo" aria-hidden="true" />
          <h3 class="text-2xl font-semibold text-titulo">Citas de hoxe: 12</h3>
          <p class="text-titulo">Tarxeta destacada (irisada). Usar como moito unha por pantalla.</p>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
/* ==================== Zona de declaracións ==================== */
import { ref } from "vue";
import {
  Users, ClipboardList, Search, BrushCleaning, Pencil, Trash2, Printer, Info, Inbox, LoaderCircle, CalendarDays,
} from "lucide-vue-next";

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

/* ==================== clases comúns ==================== */
// botón: 44 px no móbil e 40 px desde md, foco visible (como BotonAccion, sen rounded-md: a forma vén do vidro)
const boton =
  "inline-flex h-11 items-center justify-center gap-2 px-5 text-base font-semibold no-underline md:h-10 " +
  "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco disabled:cursor-not-allowed";
// botón de icona redondo de vidro
const iconaVidro = "vidro-boton size-11 shrink-0 px-0! text-titulo md:size-10";
// campo: o de CampoFormulario con forma de píldora (campo-vidro) en vez de rounded-md
const baseCampo =
  "campo-vidro h-11 w-full min-w-0 border px-4 text-base md:h-10 " +
  "focus:outline-none disabled:bg-desactivado disabled:text-texto-desactivado";
const campo = baseCampo + " border-borde bg-white focus:border-acento focus:ring-3 focus:ring-acento-claro";
const campoErro = baseCampo + " border-perigo bg-perigo-suave ring-2 ring-perigo";
</script>
