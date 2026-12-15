<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<template>
  <!-- Área persoal: só para o paciente (tamén un doctor que entra co seu DNI, se ten ficha de paciente).
       Todo é de lectura: os seus datos e, debaixo, as súas citas. Panel de vidro cos textos en píldoras crema -->
  <TarxetaPanel etiqueta="div" variante="vidro" class="w-full rounded-t-none text-left">
    <TituloSeccion><CircleUserRound class="size-5" aria-hidden="true" /> Os meus datos</TituloSeccion>
    <div class="pilula mb-8 flex flex-col gap-4 p-4 md:p-8">
      <p v-if="erroFicha" class="text-perigo" role="alert">{{ erroFicha }}</p>
      <!-- lista de definicións (dl): cada dato co seu nome (dt) e o seu valor (dd), coma na ficha do doctor -->
      <dl v-else-if="miPaciente" class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div v-for="dato in datosPaciente" :key="dato.nome">
          <dt class="text-sm font-semibold text-titulo">{{ dato.nome }}</dt>
          <dd class="mt-1 wrap-anywhere">{{ dato.valor || "—" }}</dd>
        </div>
      </dl>
      <p v-else role="status">Cargando os teus datos…</p>
      <p v-if="miPaciente" class="flex items-center gap-2 rounded-2xl border border-acento bg-acento-suave px-4 py-2 text-sm">
        <Info class="size-5 shrink-0 text-titulo" aria-hidden="true" /> Para cambiar os teus datos, ponte en contacto coa clínica.
      </p>
    </div>

    <TituloSeccion><ClipboardList class="size-5" aria-hidden="true" /> As miñas citas</TituloSeccion>
    <p v-if="erroCitas" class="pilula w-fit px-4 py-2 text-perigo" role="alert">{{ erroCitas }}</p>
    <p v-else-if="!citas" class="pilula w-fit px-4 py-2" role="status">Cargando as túas citas…</p>
    <p v-else-if="citasVisibles.length === 0" class="pilula w-fit px-4 py-2">Aínda non tes citas.</p>
    <!-- unha tarxeta por cita. No móbil, os datos un debaixo do outro; desde md, a primeira liña ten columnas de ancho
         fixo (as mesmas en todas as tarxetas), así lese coma unha listaxe, e os textos longos van na súa propia liña -->
    <ul v-else class="flex flex-col gap-4">
      <!-- as tarxetas e, no seu sitio, a liña "Hoxe": enriba as citas que aínda non chegaron, debaixo as pasadas -->
      <template v-for="fila in filas" :key="fila.cita?._id ?? 'hoxe'">
        <!-- liña verde sobre o vidro, co texto nunha píldora verde clara (a crema confundíase coas tarxetas;
             o mesmo verde ca a fila "Hoxe" da táboa de Citas). O texto nunca vai directo sobre o vidro -->
        <li v-if="fila.hoxe" class="flex items-center gap-3">
          <span class="h-0.5 w-6 shrink-0 rounded bg-acento" aria-hidden="true" />
          <span class="rounded-full border border-acento bg-acento-suave px-4 py-1 text-sm font-semibold whitespace-nowrap text-titulo shadow-sm">{{ textoAgora }}</span>
          <span class="h-0.5 flex-1 rounded bg-acento" aria-hidden="true" />
        </li>
        <li v-for="c in [fila.cita]" v-else :key="c._id" class="pilula p-4 md:px-6">
          <!-- datos curtos: enténdense sós, o seu nome (dt) é só para os lectores de pantalla (sr-only) -->
          <dl class="mb-3 grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-[6rem_3.5rem_1fr_1fr_7rem_6rem] md:items-center">
            <div class="font-semibold text-titulo tabular-nums">
              <dt class="sr-only">Data</dt>
              <dd>{{ formatearData(c.fecha) }}</dd>
            </div>
            <div class="text-right font-semibold text-titulo tabular-nums md:text-left">
              <dt class="sr-only">Hora</dt>
              <dd>{{ c.hora }}</dd>
            </div>
            <div class="col-span-2 md:col-span-1">
              <dt class="sr-only">Doctor</dt>
              <dd>{{ c.doctorId ? `${c.doctorId.nomedoc} ${c.doctorId.apeldoc}` : "(doctor eliminado)" }}</dd>
            </div>
            <div class="col-span-2 md:col-span-1">
              <dt class="sr-only">Especialidade</dt>
              <dd>{{ c.doctorId?.espedoc || "—" }}</dd>
            </div>
            <div>
              <dt class="sr-only">Estado</dt>
              <dd class="capitalize">{{ c.estado }}</dd>
            </div>
            <div class="text-right tabular-nums">
              <dt class="sr-only">Tarifa</dt>
              <dd>{{ formatearTarifa(c.tarifa) || "—" }}</dd>
            </div>
          </dl>
          <!-- textos longos: unha liña cada un; un clic ábreos enteiros -->
          <TextosCita
            :diagnostico="c.diagnostico"
            :tratamento="c.tratamiento"
            :cita="`cita do ${formatearData(c.fecha)} ás ${c.hora}`"
          />
        </li>
      </template>
    </ul>
  </TarxetaPanel>
</template>

<script setup>
/// Zona de declaracións

import { ref, computed, onMounted } from "vue";
import { CircleUserRound, ClipboardList, Info } from "lucide-vue-next";
import { getMiPaciente } from "../api/pacientes.js";
import { getCitas } from "../api/citas.js";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import TextosCita from "./TextosCita.vue"; // diagnóstico e tratamento, pregables
import { useAgora, filasConHoxe } from "../utils/agora.js"; // a liña "Hoxe" da lista

const miPaciente = ref(null); // a ficha do paciente con sesión
const citas = ref(null); // as súas citas (null = aínda cargando)
const erroFicha = ref("");
const erroCitas = ref("");

// os datos da ficha que se mostran, na orde da páxina
const datosPaciente = computed(() => {
  const p = miPaciente.value;
  return [
    { nome: "DNI/NIE", valor: p.dnipac },
    { nome: "Nome", valor: p.nomepac },
    { nome: "Apelido", valor: p.apelpac },
    { nome: "Fecha nacemento", valor: formatearData(p.nacipac) },
    { nome: "Teléfono", valor: p.movilpac },
    { nome: "Correo", valor: p.mailpac },
    { nome: "Dirección", valor: p.dirpac },
    { nome: "Provincia", valor: p.propac },
    { nome: "Municipio", valor: p.munipac },
  ];
});

// as citas sen as borradas, da máis recente á máis antiga (as datas AAAA-MM-DD pódense comparar como texto)
const citasVisibles = computed(() =>
  citas.value
    .filter((c) => c.estado !== "borrada")
    .sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)),
);

// a hora actual e as filas da lista coa liña "Hoxe" no seu sitio
const { agora, textoAgora } = useAgora();
const filas = computed(() => filasConHoxe(citasVisibles.value, agora.value));

/// Zona de ciclo de vida

// ao abrir a páxina: a ficha e as citas á vez; se unha falla, a outra móstrase igual
onMounted(() => {
  cargarFicha();
  cargarCitas();
});

/// Zona de métodos ou funcións

// a ficha do paciente con sesión (o servidor sabe quen é polo token)
async function cargarFicha() {
  try {
    miPaciente.value = await getMiPaciente();
  } catch (error) {
    console.error("Erro ao cargar a ficha do paciente:", error);
    erroFicha.value = "Non se puideron cargar os teus datos. Contacta coa clínica.";
  }
}

// as citas do paciente con sesión (o servidor só envía as súas)
async function cargarCitas() {
  try {
    citas.value = await getCitas();
  } catch (error) {
    console.error("Erro ao cargar as citas do paciente:", error);
    erroCitas.value = "Non se puideron cargar as túas citas. Contacta coa clínica.";
  }
}

/// Zona de funcións auxiliares

// "2026-12-04" → "04/12/2026"
function formatearData(data) {
  return data ? data.split("-").reverse().join("/") : "";
}

// 25 → "25,00 €" ("" se a cita non ten tarifa)
function formatearTarifa(tarifa) {
  return tarifa === null || tarifa === undefined || tarifa === ""
    ? ""
    : Number(tarifa).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}
</script>
