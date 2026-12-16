<!-- eslint-disable vue/max-attributes-per-line -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<template>
  <!-- Área persoal: os datos propios de quen ten sesión, en dúas seccións separadas (cada unha co seu título e icona):
       - "Os meus datos de doctor" (🩺): só co rol doctor (GET /api/doctores/me)
       - "Os meus datos de paciente" (👤) e as súas citas como paciente: só se ten ficha de paciente co DNI da súa conta
       Un doctor que non é paciente non ve a parte de paciente; un paciente non ve a de doctor. Todo é de lectura -->
  <TarxetaPanel etiqueta="div" variante="vidro" class="w-full rounded-t-none text-left">
    <p v-if="cargando" class="pilula w-fit px-4 py-2" role="status">Cargando os teus datos…</p>
    <p v-else-if="!seccionDoctor && !seccionPaciente" class="pilula w-fit px-4 py-2">Non tes ficha de paciente nin de doctor na clínica.</p>

    <!-- sección de doctor -->
    <section v-if="!cargando && seccionDoctor">
      <TituloSeccion><Stethoscope class="size-5" aria-hidden="true" /> Os meus datos de doctor</TituloSeccion>
      <div class="pilula flex flex-col gap-4 p-4 md:p-8">
        <p v-if="erroDoctor" class="text-perigo" role="alert">{{ erroDoctor }}</p>
        <dl v-else class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div v-for="dato in datosDoctor" :key="dato.nome">
            <dt class="text-sm font-semibold text-titulo">{{ dato.nome }}</dt>
            <dd class="mt-1 wrap-anywhere">{{ dato.valor || "—" }}</dd>
          </div>
        </dl>
        <p v-if="miDoctor" class="flex items-center gap-2 rounded-2xl border border-acento bg-acento-suave px-4 py-2 text-sm">
          <Info class="size-5 shrink-0 text-titulo" aria-hidden="true" /> Para cambiar os teus datos, ponte en contacto coa clínica.
        </p>
      </div>
    </section>

    <!-- separación entre as dúas seccións (só se están as dúas): liña verde sobre o vidro -->
    <hr v-if="!cargando && seccionDoctor && seccionPaciente" class="my-10 border-0 border-t-2 border-acento">

    <!-- sección de paciente: os seus datos e as súas citas -->
    <section v-if="!cargando && seccionPaciente">
      <TituloSeccion><CircleUserRound class="size-5" aria-hidden="true" /> Os meus datos de paciente</TituloSeccion>
      <div class="pilula mb-8 flex flex-col gap-4 p-4 md:p-8">
        <p v-if="erroFicha" class="text-perigo" role="alert">{{ erroFicha }}</p>
        <!-- lista de definicións (dl): cada dato co seu nome (dt) e o seu valor (dd) -->
        <dl v-else class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div v-for="dato in datosPaciente" :key="dato.nome">
            <dt class="text-sm font-semibold text-titulo">{{ dato.nome }}</dt>
            <dd class="mt-1 wrap-anywhere">{{ dato.valor || "—" }}</dd>
          </div>
        </dl>
        <p v-if="miPaciente" class="flex items-center gap-2 rounded-2xl border border-acento bg-acento-suave px-4 py-2 text-sm">
          <Info class="size-5 shrink-0 text-titulo" aria-hidden="true" /> Para cambiar os teus datos, ponte en contacto coa clínica.
        </p>
      </div>

      <TituloSeccion><ClipboardList class="size-5" aria-hidden="true" /> As miñas citas como paciente</TituloSeccion>
      <p v-if="erroCitas" class="pilula w-fit px-4 py-2 text-perigo" role="alert">{{ erroCitas }}</p>
      <p v-else-if="!citas" class="pilula w-fit px-4 py-2" role="status">Cargando as túas citas…</p>
      <p v-else-if="citasVisibles.length === 0" class="pilula w-fit px-4 py-2">Aínda non tes citas.</p>
      <!-- unha tarxeta por cita. No móbil, os datos un debaixo do outro; desde md, a primeira liña ten columnas de ancho
           fixo (as mesmas en todas as tarxetas), así lese coma unha listaxe, e os textos longos van na súa propia liña -->
      <!-- cabeceira (só desde md): os nomes das columnas unha soa vez, coas mesmas columnas ca a primeira liña das tarxetas.
           Unha barra fina (non outra píldora) en verde claro opaco, coma a cabeceira da táboa de Citas (bg-acento-suave!: en crema non se distinguía das tarxetas) e, ao baixar, queda pegada debaixo do menú (sticky; top = alto do menú, 58 px). No móbil non serve (os datos van un debaixo do outro): alí van iconas.
           aria-hidden: os lectores de pantalla xa len o nome de cada dato (os dt ocultos das tarxetas) -->
      <template v-else>
        <div
          class="barra-vidro sticky top-[58px] z-10 mb-3 hidden gap-x-4 rounded-2xl border border-acento-claro bg-acento-suave! px-6 py-2 text-xs font-semibold tracking-wide text-titulo uppercase shadow-none! md:grid md:grid-cols-[6rem_3.5rem_1fr_1fr_7rem_6rem]"
          aria-hidden="true"
        >
          <span>Data</span><span>Hora</span><span>Doctor</span><span>Especialidade</span><span>Estado</span><span class="text-right">Tarifa</span>
        </div>
        <ul class="flex flex-col gap-4">
          <!-- as tarxetas e, no seu sitio, a liña "Hoxe": enriba as citas que aínda non chegaron, debaixo as pasadas -->
          <template v-for="fila in filas" :key="fila.cita?._id ?? 'hoxe'">
            <!-- liña verde sobre o vidro, co texto nunha píldora verde clara (a crema confundíase coas tarxetas;
                 o mesmo verde ca a fila "Hoxe" da táboa de Citas). O texto nunca vai directo sobre o vidro -->
            <li v-if="fila.hoxe" class="flex items-center gap-3">
              <span class="h-0.5 flex-1 rounded bg-acento" aria-hidden="true" />
              <span class="rounded-full border border-acento bg-acento-suave px-4 py-1 text-sm font-semibold whitespace-nowrap text-titulo shadow-sm">{{ textoAgora }}</span>
              <span class="h-0.5 flex-1 rounded bg-acento" aria-hidden="true" />
            </li>
            <!-- md:snap-start: ao deixar de desprazar preto do comezo dunha tarxeta, a páxina axústase para que quede xusto
                 debaixo da cabeceira (ver axusteSuave). scroll-mt-10: 40 px que se suman aos 64 da páxina (md:scroll-pt-16
                 en index.html) = 104 px desde arriba: menú (58) + cabeceira (34) + 12 de oco -->
            <li v-for="c in [fila.cita]" v-else :key="c._id" class="pilula p-4 md:snap-start md:scroll-mt-10 md:px-6">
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
                <!-- no móbil, unha icona gris diante dos datos menos evidentes (desde md xa os nomea a cabeceira) -->
                <div class="col-span-2 md:col-span-1">
                  <dt class="sr-only">Doctor</dt>
                  <dd class="flex items-center gap-2"><Stethoscope class="size-4 shrink-0 text-texto-desactivado md:hidden" aria-hidden="true" />{{ c.doctorId ? `${c.doctorId.nomedoc} ${c.doctorId.apeldoc}` : "(doctor eliminado)" }}</dd>
                </div>
                <div class="col-span-2 md:col-span-1">
                  <dt class="sr-only">Especialidade</dt>
                  <dd class="flex items-center gap-2"><BriefcaseMedical class="size-4 shrink-0 text-texto-desactivado md:hidden" aria-hidden="true" />{{ c.doctorId?.espedoc || "—" }}</dd>
                </div>
                <div>
                  <dt class="sr-only">Estado</dt>
                  <dd class="flex items-center gap-2 capitalize"><CircleDot class="size-4 shrink-0 text-texto-desactivado md:hidden" aria-hidden="true" />{{ c.estado }}</dd>
                </div>
                <div class="text-right tabular-nums">
                  <dt class="sr-only">Tarifa</dt>
                  <dd>{{ formatearTarifa(c.tarifa) || "—" }}</dd>
                </div>
              </dl>
              <!-- textos longos: unha liña cada un; un clic ábreos enteiros -->
              <TextosCita
                :motivo="c.motivo"
                :diagnostico="c.diagnostico"
                :tratamento="c.tratamiento"
                :cita="`cita do ${formatearData(c.fecha)} ás ${c.hora}`"
              />
            </li>
          </template>
        </ul>
      </template>
    </section>
  </TarxetaPanel>
</template>

<script setup>
/// Zona de declaracións

import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { CircleUserRound, ClipboardList, Info, Stethoscope, BriefcaseMedical, CircleDot } from "lucide-vue-next";
import { getMiPaciente } from "../api/pacientes.js";
import { getMiDoctor } from "../api/doctores.js";
import { getMisCitas } from "../api/citas.js";
import { useauthStore } from "../store/authStore.js";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import TextosCita from "./TextosCita.vue"; // diagnóstico e tratamento, pregables
import { useAgora, filasConHoxe } from "../utils/agora.js"; // a liña "Hoxe" da lista

const authStore = useauthStore(); // o rol: só o doctor ten sección de doctor

const miPaciente = ref(null); // a ficha de paciente de quen ten sesión
const erroFicha = ref("");
const senFicha = ref(false); // true = non ten ficha de paciente (o servidor responde 404): a sección non se ve
const citas = ref(null); // as súas citas como paciente (null = aínda cargando)
const erroCitas = ref("");

const miDoctor = ref(null); // a ficha de doctor (só co rol doctor)
const erroDoctor = ref("");
const senDoctor = ref(false); // true = rol doctor pero sen ficha (404)

// que seccións se ven: a de paciente se ten ficha (ou se fallou ao cargala, para mostrar o erro);
// a de doctor só co rol doctor e con ficha
const seccionPaciente = computed(() => Boolean(miPaciente.value || erroFicha.value));
const seccionDoctor = computed(() => authStore.esDoctor && Boolean(miDoctor.value || erroDoctor.value));

// mentres falta algunha resposta, só "Cargando…" (así as seccións non aparecen unha despois da outra)
const cargando = computed(() =>
  (!miPaciente.value && !erroFicha.value && !senFicha.value) ||
  (authStore.esDoctor && !miDoctor.value && !erroDoctor.value && !senDoctor.value),
);

// os datos da ficha de doctor, na orde da páxina
const datosDoctor = computed(() => {
  const d = miDoctor.value;
  return [
    { nome: "Nome", valor: d.nomedoc },
    { nome: "Apelidos", valor: d.apeldoc },
    { nome: "Especialidade", valor: d.espedoc },
    { nome: "Correo", valor: d.maildoc },
    { nome: "Móbil", valor: d.movildoc },
    { nome: "Colexiado", valor: d.coledoc ? "Si" : "Non" },
  ];
});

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

// ao abrir a páxina: as fichas e as citas á vez; se unha falla, as outras móstranse igual
// axuste suave do desprazamento (só desde md e só nesta páxina): o navegador, ao deixar de desprazar PRETO do comezo
// dunha tarxeta, lévaa xusto debaixo da cabeceira (snap "proximity": lonxe dunha tarxeta, ou dentro dunha moi alta,
// non fai nada). Vai no <html> porque é a páxina enteira a que se despraza; ao saír quítase
const CLASES_AXUSTE = ["md:snap-y", "md:snap-proximity"];
onMounted(() => document.documentElement.classList.add(...CLASES_AXUSTE));
onBeforeUnmount(() => document.documentElement.classList.remove(...CLASES_AXUSTE));

onMounted(() => {
  cargarFicha();
  cargarCitas();
  if (authStore.esDoctor) cargarFichaDoctor();
});

/// Zona de métodos ou funcións

// a ficha do paciente con sesión (o servidor sabe quen é polo token)
async function cargarFicha() {
  try {
    miPaciente.value = await getMiPaciente();
  } catch (error) {
    if (error.response?.status === 404) {
      senFicha.value = true;
      return;
    }
    console.error("Erro ao cargar a ficha do paciente:", error);
    erroFicha.value = "Non se puideron cargar os teus datos. Contacta coa clínica.";
  }
}

// a ficha de doctor de quen ten sesión (rol doctor; o servidor atópao polo correo do token)
async function cargarFichaDoctor() {
  try {
    miDoctor.value = await getMiDoctor();
  } catch (error) {
    if (error.response?.status === 404) {
      senDoctor.value = true;
      return;
    }
    console.error("Erro ao cargar a ficha do doctor:", error);
    erroDoctor.value = "Non se puideron cargar os teus datos de doctor. Contacta coa clínica.";
  }
}

// as citas da persoa con sesión como paciente (GET /api/citas/me, polo DNI do token)
async function cargarCitas() {
  try {
    citas.value = await getMisCitas();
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
