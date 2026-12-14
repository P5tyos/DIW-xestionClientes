<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <!-- páxina de acceso: un panel estreito centrado (só dous campos, non precisa máis ancho) -->
  <!-- variante="vidro": panel de vidro transparente; o formulario vai dentro nunha píldora crema (pilula) -->
  <!-- max-w-lg: o mesmo ancho ca Rexistro -->
  <TarxetaPanel variante="vidro" class="mx-auto w-full max-w-lg text-left">
    <TituloSeccion><LogIn class="size-5" aria-hidden="true" /> Acceso de usuario</TituloSeccion>

    <!-- Entrar envía DNI (ou correo) e contrasinal a /api/auth/login; se son correctos, garda a sesión (authStore) e vai a Inicio -->
    <form class="pilula flex flex-col gap-4 p-4 md:p-6" @submit.prevent="handleLogin">
      <!-- accédese co DNI/NIE ou co correo (o backend busca nos dous). Aliñado á esquerda, porque pode ser un correo (texto).
           autocomplete: así o navegador e os xestores de contrasinais recoñecen o formulario de acceso -->
      <CampoFormulario id="dni" etiqueta="DNI/NIE ou correo" v-slot="{ clases }">
        <input id="dni" v-model="dni" type="text" autocomplete="username" required :class="clases" />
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

      <!-- contrasinal esquecido, á dereita (sen "Lembrar a sesión": a sesión gárdase sempre, decisión do alumno) -->
      <div class="flex justify-end text-sm">
        <!-- aínda non hai páxina para recuperalo: é un botón con aspecto de ligazón que avisa diso -->
        <button type="button" class="text-acento underline hover:text-acento-escuro" @click="contrasinalEsquecido">
          Esqueciches o contrasinal?
        </button>
      </div>

      <!-- cargando: bloqueado mentres se espera a resposta do servidor (evita enviar dúas veces) -->
      <BotonAccion tipo="submit" class="w-full" :disabled="cargando">{{ cargando ? "Entrando…" : "Entrar" }}</BotonAccion>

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
import { useRouter } from "vue-router";
import { LogIn, Eye, EyeOff } from "lucide-vue-next";
import { loginUsuario } from "../api/auth.js";
import { useauthStore } from "../store/authStore.js";
import { alertaError, alertaInfo } from "../utils/alertas.js";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import CampoFormulario from "./comun/CampoFormulario.vue";
import BotonAccion from "./comun/BotonAccion.vue";

const router = useRouter();
const authStore = useauthStore(); // sesión do usuario (token, dni, rol…)

const dni = ref(""); // DNI/NIE (ou correo) escrito: é o nome de usuario
const contrasinal = ref(""); // contrasinal escrito
const verContrasinal = ref(false); // true = o contrasinal vese en texto normal
const cargando = ref(false); // true mentres se espera a resposta do servidor

/// Zona de métodos ou funcións

// botón Entrar: envía os datos ao servidor; se son correctos garda a sesión e vai a Inicio
async function handleLogin() {
  const usuarioLimpo = dni.value.trim();
  // os campos levan "required", pero Enter cun campo só con espazos pasaría igual
  if (!usuarioLimpo || !contrasinal.value.trim()) {
    alertaError("Debes indicar usuario (DNI ou correo) e contrasinal.");
    return;
  }

  cargando.value = true;
  try {
    // o backend acepta "usuario" (DNI ou correo) e "password"
    const data = await loginUsuario({
      usuario: usuarioLimpo,
      password: contrasinal.value,
    });

    if (!data?.token) {
      throw new Error("Non se recibiu un token de autenticación válido.");
    }

    // garda a sesión (tamén no sessionStorage: segue despois de F5, remata ao pechar a pestana)
    authStore.setAuthData({
      dniusu: data.dniusu,
      mailusu: data.mailusu,
      rol: data.rol,
      token: data.token,
      nome: data.nome, // para o saúdo de Inicio
    });

    contrasinal.value = ""; // non deixamos o contrasinal na memoria do formulario
    await router.push("/");
  } catch (err) {
    // a mensaxe do servidor (ex.: "Credenciales incorrectas") ou, se non hai, a do erro
    alertaError(
      err.response?.data?.message ||
        err.response?.data?.mensaje ||
        err.response?.data?.error ||
        err.message ||
        "Erro ao iniciar sesión.",
    );
  } finally {
    cargando.value = false;
  }
}

// ligazón "Esqueciches o contrasinal?": de momento só avisa
function contrasinalEsquecido() {
  alertaInfo("A recuperación do contrasinal aínda non está dispoñible.");
}
</script>
