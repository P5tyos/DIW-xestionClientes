<template>
  <!-- contedor da app: mesmo ancho en todas as páxinas (máx. 1280 px, para que caiba a táboa de pacientes), menú arriba, páxina no medio e pé abaixo.
       Sen id="app": ese id xa o ten o div de index.html onde se monta Vue (non pode haber dous) -->
  <div class="mx-auto flex min-h-screen w-full max-w-7xl flex-col py-4">
    <!-- fondo da web: capa fixa e nítida detrás de todo (estilo vidro líquido, clase en style.css).
         Decorativo: aria-hidden -->
    <div
      class="fondo-vidro"
      aria-hidden="true"
    />
    <NavBar />
    <!-- Aquí se carga a páxina de cada ruta. <main> marca o contido principal para os lectores de pantalla;
         desde md crece (flex-1) para que, nas páxinas curtas, o pé quede abaixo da pantalla e non no medio -->
    <main class="md:flex-1">
      <router-view />
    </main>
    <FooTer />
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
import FooTer from './components/FooTer.vue'
import { watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useauthStore, caducidadeToken } from './store/authStore.js'
import { alertaInfo } from './utils/alertas.js'

const authStore = useauthStore()
const router = useRouter()

// fin da sesión ás 8 h aínda que non se cambie de páxina: os datos médicos non quedan á vista.
// (o router tamén o comproba en cada cambio de páxina; o primeiro que o detecta pecha a sesión e avisa)
let temporizador = null

// se o token xa caducou: pecha a sesión, vai a Acceso e avisa
function pecharSeCaducou() {
  if (!authStore.comprobarCaducidade()) return
  router.push('/acceso')
  alertaInfo('A túa sesión caducou. Volve iniciar sesión.', 'Sesión caducada')
}

// ao iniciar sesión (ou ao abrir a app cunha sesión gardada) prográmase o aviso para o momento exacto; ao pechala, anúlase
watch(() => authStore.token, (token) => {
  clearTimeout(temporizador)
  if (token) {
    temporizador = setTimeout(pecharSeCaducou, Math.max(0, caducidadeToken(token) - Date.now()))
  }
}, { immediate: true })

// co ordenador en suspensión o temporizador para: ao volver á pestana comprobámolo outra vez
onMounted(() => document.addEventListener('visibilitychange', pecharSeCaducou))
onUnmounted(() => {
  document.removeEventListener('visibilitychange', pecharSeCaducou)
  clearTimeout(temporizador)
})
</script>
