<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <!-- páxina de acceso: un panel estreito centrado (só dous campos, non precisa máis ancho) -->
  <!-- variante="vidro": panel de vidro transparente; o formulario vai dentro nunha píldora crema (pilula) -->
  <TarxetaPanel variante="vidro" class="mx-auto w-full max-w-md text-left">
    <TituloSeccion><LogIn class="size-5" aria-hidden="true" /> Acceso de usuario</TituloSeccion>

    <!-- de momento só o esqueleto: o envío non comproba nada (falta o backend de usuarios) -->
    <form class="pilula flex flex-col gap-4 p-4 md:p-6" @submit.prevent="entrar">
      <!-- accédese co DNI/NIE (o mesmo co que se rexistra); centrado, coma todos os DNI.
           autocomplete: así o navegador e os xestores de contrasinais recoñecen o formulario de acceso -->
      <CampoFormulario id="dni" etiqueta="DNI/NIE" v-slot="{ clases }">
        <input id="dni" v-model="dni" type="text" autocomplete="username" required :class="[clases, 'text-center']" />
      </CampoFormulario>

      <CampoFormulario id="contrasinal" etiqueta="Contrasinal" v-slot="{ clases }">
        <input
          id="contrasinal"
          v-model="contrasinal"
          :type="verContrasinal ? 'text' : 'password'"
          autocomplete="current-password"
          required
          :class="clases"
        />
        <!-- 👁 mostra ou oculta o contrasinal; aria-pressed di se está visible -->
        <BotonAccion
          variante="icona"
          class="shrink-0"
          :aria-pressed="verContrasinal"
          :aria-label="verContrasinal ? 'Ocultar o contrasinal' : 'Mostrar o contrasinal'"
          :title="verContrasinal ? 'Ocultar o contrasinal' : 'Mostrar o contrasinal'"
          @click="verContrasinal = !verContrasinal"
        >
          <EyeOff v-if="verContrasinal" class="size-5" aria-hidden="true" />
          <Eye v-else class="size-5" aria-hidden="true" />
        </BotonAccion>
      </CampoFormulario>

      <!-- lembrar sesión á esquerda, contrasinal esquecido á dereita (no móbil, se non caben, un debaixo do outro) -->
      <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
        <label class="flex items-center gap-2">
          <input v-model="lembrar" type="checkbox" class="size-5 accent-acento" /> Lembrar a sesión
        </label>
        <!-- aínda non hai páxina para recuperalo: é un botón con aspecto de ligazón que avisa diso -->
        <button type="button" class="text-acento underline hover:text-acento-escuro" @click="contrasinalEsquecido">
          Esqueciches o contrasinal?
        </button>
      </div>

      <BotonAccion tipo="submit" class="w-full">Entrar</BotonAccion>

      <!-- rexistro de usuarios novos: abre a súa propia páxina -->
      <p class="text-center text-sm">
        Novo usuario? <RouterLink to="/rexistro" class="text-acento underline hover:text-acento-escuro">Rexistra unha conta</RouterLink>
      </p>
    </form>
  </TarxetaPanel>
</template>

<script setup>

/// Zona de declaracións

import { ref } from "vue";
import { LogIn, Eye, EyeOff } from "lucide-vue-next";
import { alertaInfo } from "../utils/alertas.js";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import CampoFormulario from "./comun/CampoFormulario.vue";
import BotonAccion from "./comun/BotonAccion.vue";

const dni = ref(""); // DNI/NIE escrito (é o nome de usuario)
const contrasinal = ref(""); // contrasinal escrito
const verContrasinal = ref(false); // true = o contrasinal vese en texto normal
const lembrar = ref(false); // checkbox "Lembrar a sesión"

/// Zona de métodos ou funcións

// botón Entrar: de momento só avisa (o acceso real precisa usuarios e contrasinais no backend)
function entrar() {
  alertaInfo("O acceso aínda non está dispoñible.");
}

// ligazón "Esqueciches o contrasinal?": de momento só avisa
function contrasinalEsquecido() {
  alertaInfo("A recuperación do contrasinal aínda non está dispoñible.");
}
</script>
