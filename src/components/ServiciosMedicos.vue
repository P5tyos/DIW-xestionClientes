<!--Step 1 create the vue file. and populate it with the minimum.
    copy the nearest match from other files-->

<template>
  <div class="w-full px-4 py-8 text-left md:px-8 md:py-12">
    <!-- estilo vidro líquido: un panel de vidro transparente con todo dentro; o texto vai en píldoras crema
         e as tarxetas son crema (pilula). A animación de entrada (filter) vai nas tarxetas, non no panel,
         así non estraga o desenfoque do vidro (backdrop-filter) -->
    <TarxetaPanel variante="vidro" etiqueta="div" class="flex flex-col gap-6">
      <section class="pilula p-4 text-center md:p-8">
        <h1 class="mb-4 text-4xl font-semibold text-titulo">Servicios médicos</h1>
        <p class="leading-relaxed">
          Elige el servicio que necesitas y te contamos en qué consiste.
        </p>
      </section>
      <!-- step 4.2B  adding ther html that will show the data.
       unha tarxeta (foto + nome) por servizo: 1 por fila no móbil, 3 por fila (2 filas) desde md.
       grid-flow-row-dense: o detalle (ancho completo) vai no código xusto despois da tarxeta premida;
       "dense" fai que as tarxetas seguintes enchan antes o oco da mesma fila, así o detalle queda debaixo da fila -->
      <!-- unha soa grella: primeiro os servizos e despois (REQ-004) as especialidades (tarxetas) -->
      <div class="grid grid-flow-row-dense grid-cols-1 gap-6 md:grid-cols-3">
        <template v-for="servizo in tarxetas" :key="servizo.id">
          <!-- step 5.2  adding a "button" to show the selected data: depending on the value of "selecionado".
               premer abre o detalle; premer outra vez na mesma tarxeta péchao -->
          <button
            :id="`tarxeta-${servizo.id}`"
            type="button"
            class="pilula overflow-hidden text-left transition hover:shadow-xl motion-safe:hover:-translate-y-1"
            :class="[
              /* aberta: marco verde grosso (co ! para gañar ao marco branco de pilula; un ring non serve porque usa box-shadow, coma a sombra da píldora) */
              seleccionado?.id === servizo.id ? 'border-2! border-acento!' : '',
              /* agochada ata que entra na pantalla; con movemento reducido sempre visible e sen animación */
              aparecidas.has(`tarxeta-${servizo.id}`) ? 'motion-safe:animate-entrada' : 'motion-safe:opacity-0',
            ]"
            :style="{ animationDelay: `${atrasos[`tarxeta-${servizo.id}`] ?? 0}ms` }"
            :aria-expanded="seleccionado?.id === servizo.id"
            :aria-controls="seleccionado?.id === servizo.id ? 'detalle-servizo' : undefined"
            @click="alternarServizo(servizo, $event)"
          >
            <!-- alt="" porque a foto é decorativa: o nome do servizo xa está no texto do botón.
                 Se a foto non existe (@error), móstrase no seu sitio a icona da especialidade -->
            <img
              v-if="!senFoto.has(servizo.id)"
              :src="servizo.imaxe"
              alt=""
              width="600"
              height="400"
              loading="eager"
              class="h-48 w-full object-cover"
              @error="senFoto.add(servizo.id)"
            />
            <span v-else class="flex h-48 w-full items-center justify-center bg-acento-suave" aria-hidden="true">
              <component :is="iconas[servizo.icona] ?? Stethoscope" class="size-16 text-acento" />
            </span>
            <span class="block p-4">
              <span class="block text-lg font-semibold text-titulo">{{ servizo.nome }}</span>
              <span class="block text-sm">{{ servizo.subtitulo }}</span>
            </span>
          </button>

          <!-- step 6.2: load the data the medical service currently selected according to the seleccionado variable
               detalle do servizo escollido: só existe para a tarxeta aberta e ocupa toda a fila (col-span-full) -->
          <!-- TarxetaPanel sen variante = píldora crema (o texto lese ben enriba do vidro) -->
          <!-- abrir e pechar suave (coma o detalle das citas): <Transition> pon as clases de "desde" ao aparecer
               e as de "ata" ao desaparecer. A altura anímase coa grella (fila de 0fr a 1fr) e con opacidade;
               -mb-6 anula o oco da grella (gap-6) mentres está pechado, así as tarxetas de debaixo soben suaves.
               O "!" fai que 0fr gañe ao 1fr do div. overflow-hidden só durante a animación (se non, cortaría a sombra).
               :css: ao cambiar a outra tarxeta da mesma fila, sen animación (o detalle queda no sitio e só cambia o contido;
               se non, un pecharíase mentres o outro se abre e todo o de debaixo daría un salto) -->
          <Transition
            :css="!semAnimacion"
            enter-active-class="transition-[grid-template-rows,opacity,margin] duration-400 ease-in-out motion-reduce:transition-none [&>div]:overflow-hidden"
            leave-active-class="transition-[grid-template-rows,opacity,margin] duration-400 ease-in-out motion-reduce:transition-none [&>div]:overflow-hidden"
            enter-from-class="grid-rows-[0fr]! -mb-6 opacity-0"
            leave-to-class="grid-rows-[0fr]! -mb-6 opacity-0"
          >
            <div v-if="seleccionado?.id === servizo.id" class="col-span-full grid grid-rows-[1fr]">
              <div class="min-h-0">
                <TarxetaPanel id="detalle-servizo">
                  <div class="mb-2 flex items-start justify-between gap-4">
                    <h2 class="text-2xl font-semibold text-titulo">
                      {{ servizo.nome }} · {{ servizo.subtitulo }}
                    </h2>
                    <BotonAccion variante="icona" class="shrink-0" title="Pechar" aria-label="Pechar o detalle" @click="pecharDetalle">
                      <X class="size-5" aria-hidden="true" />
                    </BotonAccion>
                  </div>
                  <p class="mb-4 leading-relaxed">{{ servizo.descricion }}</p>

                  <h3 class="mb-2 font-semibold text-titulo">Incluye</h3>
                  <!-- cada cousa incluída nunha tesela verde clara de esquinas redondeadas: 3 en liña desde md (enchen o ancho do panel), unha por fila no móbil -->
                  <ul class="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
                    <li v-for="cousa in servizo.inclue" :key="cousa" class="flex items-start gap-2 rounded-2xl bg-acento-suave p-3 leading-relaxed">
                      <Check class="mt-1 size-4 shrink-0 text-acento" aria-hidden="true" />
                      {{ cousa }}
                    </li>
                  </ul>

                  <!-- Pedir cita á esquerda e o prezo na mesma liña, á dereita (importes á dereita, regra do profesor).
                       Se non hai prezo (tarifas sen cargar ou servizo sen tarifas) só se ve o botón.
                       En titulo (non acento): sobre a píldora crema o acento queda xusto no límite de 4.5:1 -->
                  <div class="flex items-center justify-between gap-4">
                    <BotonAccion to="/xestion-citas">Pedir cita</BotonAccion>
                    <p v-if="prezoDesde(servizo) !== null" class="text-right text-lg font-semibold text-titulo tabular-nums">
                      A partir de {{ prezoDesde(servizo) }} €
                    </p>
                  </div>
                </TarxetaPanel>
              </div>
            </div>
          </Transition>
        </template>
      </div>
    </TarxetaPanel>
  </div>
</template>

<script setup>
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import { servizos, especialidades } from "../data/servizos.js"; //step 4.2 tell this file, where the data lives
import { ref, reactive, nextTick, onMounted, onBeforeUnmount } from "vue";
import { obtenerTarifas } from "../api/tarifas.js";
import { useauthStore } from "../store/authStore.js";
import BotonAccion from "./comun/BotonAccion.vue"; //step 6.1 inport a commun element
import { X, Check, Eye, HeartPulse, ScanFace, Bone, Brain, Stethoscope } from "lucide-vue-next";

const authStore = useauthStore(); // só con sesión iniciada se ven os prezos

// todas as tarxetas da páxina nunha lista: os servizos e despois as especialidades (REQ-004)
const tarxetas = [...servizos, ...especialidades];

// iconas das especialidades polo nome que ten cada unha en servizos.js (a que se ve se falta a foto)
const iconas = { Eye, HeartPulse, ScanFace, Bone, Brain };

// ids das tarxetas cuxa foto non cargou (non existe aínda): nelas móstrase a icona
const senFoto = reactive(new Set());

// step 5.1 : implement a variable that remembers which option is clicked/selected by the user
// o servizo aberto agora mesmo (null = ningún: ao entrar non hai detalle aberto)
const seleccionado = ref(null);
// true durante un cambio a outra tarxeta da mesma fila: o detalle cambia sen animación (ver o <Transition>)
const semAnimacion = ref(false);

// tarifas cargadas do backend (/api/tarifas); baleira se aínda non chegaron ou se fallou a carga
const tarifas = ref([]);

// ids das tarxetas que xa entraron na pantalla (as outras seguen agochadas)
const aparecidas = ref(new Set());

// atraso da animación de cada tarxeta en ms (id → ms), para que aparezan unha tras outra
const atrasos = reactive({});

// separación entre unha tarxeta e a seguinte do mesmo grupo
const PASO_MS = 105;

// vixía que avisa cando unha tarxeta entra na pantalla (ao abrir a páxina ou ao baixar)
let vixia = null;

// ao montar: vixiamos cada tarxeta; as que entran xuntas aparecen en orde, unha tras outra (PASO_MS)
onMounted(() => {
  vixia = new IntersectionObserver(
    (entradas) => {
      let orde = 0;
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        atrasos[entrada.target.id] = orde * PASO_MS;
        orde++;
        aparecidas.value.add(entrada.target.id);
        vixia.unobserve(entrada.target); // só aparece unha vez
      }
    },
    { threshold: 0.2 } // aparece cando se ve polo menos un 20 % da tarxeta
  );
  tarxetas.forEach((s) => vixia.observe(document.getElementById(`tarxeta-${s.id}`)));
});

// ao saír da páxina deixamos de vixiar
onBeforeUnmount(() => vixia?.disconnect());

// ao entrar na páxina pedimos as tarifas; se fallan non avisamos: só non se ven os prezos
onMounted(async () => {
  // as tarifas só se ven con sesión iniciada: sen ela non se piden e non se mostra o prezo "A partir de"
  if (!authStore.estaAutenticado) return;
  try {
    tarifas.value = await obtenerTarifas();
  } catch (error) {
    console.error("Non se puideron cargar as tarifas", error);
  }
});

// prezo máis baixo entre as tarifas do servizo (servizo.tarifas = os seus ids); null se non ten ningunha
function prezoDesde(servizo) {
  const prezos = tarifas.value
    .filter((t) => servizo.tarifas.includes(t.id))
    .map((t) => t.prezo);
  return prezos.length > 0 ? Math.min(...prezos) : null;
}

// tarxeta premida: se xa estaba aberta péchaa; se non, ábrea (e pecha a que houbese aberta)
async function alternarServizo(servizo, evento) {
  const tarxeta = evento.currentTarget; // gárdase antes do await: despois xa non está no evento
  // outra tarxeta da mesma fila (mesma altura na páxina ca a aberta): cambio sen animación
  const anterior = seleccionado.value && document.getElementById(`tarxeta-${seleccionado.value.id}`);
  semAnimacion.value = Boolean(anterior && anterior !== tarxeta && anterior.offsetTop === tarxeta.offsetTop);
  seleccionado.value = seleccionado.value?.id === servizo.id ? null : servizo;
  // ao abrir ou pechar un detalle as tarxetas móvense: esperamos a que Vue debuxe e,
  // se a tarxeta premida quedou fóra da pantalla, desprazamos o xusto para vela
  await nextTick();
  tarxeta.scrollIntoView({ block: "nearest" });
}

// botón ✕ do detalle: pecha e devolve o foco á tarxeta (se non, o foco perderíase co panel)
function pecharDetalle() {
  const id = seleccionado.value.id;
  semAnimacion.value = false; // pechar sempre é suave
  seleccionado.value = null;
  document.getElementById(`tarxeta-${id}`).focus();
}
</script>
