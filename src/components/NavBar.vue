<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <!-- barra de navegación: no móbil logo + botón ☰ (o menú ábrese debaixo, en vertical); desde md, menú en liña.
       Esc pecha o menú aberto -->
  <!-- desde md o menú queda fixo arriba (sticky top-0) e a páxina pasa por debaixo; z-20 para quedar enriba do contido
       (o tooltip de Gardar usa z-10). No móbil desprázase coa páxina coma sempre -->
  <!-- estilo vidro líquido: barra crema esmerillada (barra-vidro, style.css) cunha liña verde abaixo, texto verde escuro -->
  <nav class="barra-vidro flex flex-wrap items-center justify-between gap-2 border-b-2 border-acento-claro px-4 py-2 text-titulo md:sticky md:top-0 md:z-20 md:px-8" @keydown.esc="aberto = false">
    <!-- logo e nome: ligazón á páxina de inicio (coma na maioría das webs). O texto "Sanidad Teis" é o nome da ligazón
         para os lectores de pantalla; min-h-11: 44 px de alto para premela ben no móbil -->
    <RouterLink to="/" title="Ir ao inicio" class="flex min-h-11 items-center gap-2 font-semibold text-titulo no-underline md:min-h-10">
      <!-- logo: corazón vermello cunha cruz branca (decorativo: o nome xa vai ao lado).
           O seu vermello é o do logo, non unha cor da interface: única excepción á paleta -->
      <svg class="size-7" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="#e63946"
          stroke="white"
          stroke-width="1"
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
        <rect x="10.75" y="6.5" width="2.5" height="8" fill="white" />
        <rect x="8" y="9.25" width="8" height="2.5" fill="white" />
      </svg>
      Sanidad Teis
    </RouterLink>

    <!-- botón ☰ só no móbil (md:hidden). aria-expanded di aos lectores de pantalla se o menú está aberto.
         Sobre a barra crema xa se ve o contorno de foco normal (foco), sen excepción -->
    <button
      type="button"
      class="inline-flex size-11 items-center justify-center rounded-full hover:bg-crema md:hidden"
      :aria-expanded="aberto"
      aria-controls="menu-principal"
      :aria-label="aberto ? 'Pechar o menú' : 'Abrir o menú'"
      @click="aberto = !aberto"
    >
      <X v-if="aberto" class="size-6" aria-hidden="true" />
      <Menu v-else class="size-6" aria-hidden="true" />
    </button>

    <!-- menú: no móbil só se ve se está aberto (ocupa toda a liña de abaixo); desde md sempre en liña.
         Páxina actual subliñada en verde (acento): [&.router-link-active] é máis específico que border-transparent, así gaña sempre -->
    <ul
      id="menu-principal"
      class="w-full flex-col gap-1 pb-2 md:flex md:w-auto md:flex-row md:gap-4 md:pb-0"
      :class="aberto ? 'flex' : 'hidden'"
    >
      <li v-for="ligazon in ligazons" :key="ligazon.ruta">
        <RouterLink
          :to="ligazon.ruta"
          class="block border-b-4 border-transparent px-2 py-2 font-semibold text-titulo no-underline md:px-0 md:py-1 [&.router-link-active]:border-acento"
        >
          {{ ligazon.texto }}
        </RouterLink>
      </li>
      <!-- Acceso / Saír, ao final á dereita (coma na maioría das webs): no móbil icona + texto; desde md só a icona
           (o texto queda para os lectores de pantalla con md:sr-only).
           Sen sesión: ligazón a Acceso (silueta). Con sesión: botón Saír (porta con frecha), que pregunta antes de pechar -->
      <li class="md:ml-4">
        <button
          v-if="authStore.estaAutenticado"
          type="button"
          :title="`Pechar a sesión (${authStore.dniusu})`"
          class="flex items-center gap-2 border-b-4 border-transparent px-2 py-2 font-semibold text-titulo md:px-0 md:py-1"
          @click="pecharSesion"
        >
          <LogOut class="size-6" aria-hidden="true" />
          <span class="md:sr-only">Saír</span>
        </button>
        <RouterLink
          v-else
          to="/acceso"
          title="Acceso de usuario"
          class="flex items-center gap-2 border-b-4 border-transparent px-2 py-2 font-semibold text-titulo no-underline md:px-0 md:py-1 [&.router-link-active]:border-acento"
        >
          <CircleUserRound class="size-6" aria-hidden="true" />
          <span class="md:sr-only">Acceso</span>
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Menu, X, CircleUserRound, LogOut } from "lucide-vue-next";
import { useauthStore } from "../store/authStore.js";
import { usePacienteStore } from "../store/pacienteStore.js";
import { useDoctorStore } from "../store/doctorStore.js";
import { alertaConfirmacion } from "../utils/alertas.js";

const authStore = useauthStore(); // sesión do usuario (token, dni, rol…)
const router = useRouter();

const aberto = ref(false); // menú do móbil aberto ou pechado

// as páxinas do menú (así o <li> escríbese unha soa vez)
const todasLigazons = [
  { ruta: "/", texto: "Inicio" },
  { ruta: "/servicios-medicos", texto: "Servicios Medicos" },  //step 3.1 add it to the navbar
  { ruta: "/tarifas", texto: "Tarifas" },
  { ruta: "/xestion-pacientes", texto: "Pacientes" },
  { ruta: "/xestion-doctores", texto: "Doctores" },
  { ruta: "/xestion-citas", texto: "Citas" },
  { ruta: "/axenda", texto: "Axenda" },
  // "Sobre nós" está no pé de páxina (FooTer.vue), coma Aviso Legal
];

// paso 6 do plan de roles: só as ligazóns que o usuario pode abrir. Os roles de cada páxina lense do router
// (meta.roles), así menú e router nunca discrepan. Sen meta.roles = páxina pública (sempre visible)
const ligazons = computed(() =>
  todasLigazons.filter((ligazon) => {
    const { roles, sesion } = router.resolve(ligazon.ruta).meta;
    if (sesion && !authStore.estaAutenticado) return false; // meta.sesion: só con sesión (calquera rol)
    return !roles || (authStore.estaAutenticado && roles.includes(authStore.rol));
  })
);

// ao cambiar de páxina, o menú do móbil péchase só
const ruta = useRoute();
watch(() => ruta.path, () => {
  aberto.value = false;
});

// botón Saír: pregunta antes de pechar a sesión. alertaConfirmacion devolve un obxecto: hai que mirar .isConfirmed
async function pecharSesion() {
  const resposta = await alertaConfirmacion("Seguro que queres pechar a sesión?", "Pechar sesión");
  if (!resposta.isConfirmed) return;
  authStore.logout(); // borra a sesión do estado e do localStorage
  // tamén o paciente e o doctor seleccionados (para Citas): o seguinte usuario non debe atopalos
  usePacienteStore().limpiarPaciente();
  useDoctorStore().limpiarDoctor();
  aberto.value = false; // pecha o menú do móbil
  router.push("/"); // volve a Inicio
}
</script>
