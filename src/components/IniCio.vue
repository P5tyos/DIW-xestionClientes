<template>
  <div class="w-full px-4 py-8 text-left md:px-8 md:py-12">
    <!-- saúdo despois de iniciar sesión: só a primeira vez que se chega a Inicio tras o login (authStore.saudoPendente).
         Panel de vidro co texto nunha píldora crema; entra crecendo (animate-saudo) e solta unha explosión de chispas.
         Con "movemento reducido" aparece sen animación nin chispas. role="status": os lectores de pantalla len o saúdo -->
    <section v-if="mostrarSaudo && authStore.estaAutenticado" class="panel-vidro relative mx-auto mb-8 max-w-2xl p-3 motion-safe:animate-saudo" role="status">
      <!-- as chispas (o span de abaixo, absolute) pintan enriba da píldora: voan por riba do nome -->
      <div class="pilula px-6 py-4 text-center">
        <p class="text-2xl font-semibold text-titulo">Ola{{ authStore.nome ? `, ${authStore.nome}` : "" }}!</p>
        <p class="mt-1">Que bo verte de novo en Sanidad Teis.</p>
      </div>
      <!-- chispas: decorativas (aria-hidden), saen do centro do panel; cada unha leva o seu destino, xiro, atraso e cor -->
      <span aria-hidden="true" class="pointer-events-none absolute inset-0 motion-reduce:hidden">
        <Sparkle
          v-for="(chispa, i) in chispas"
          :key="i"
          class="chispa-brillo absolute top-1/2 left-1/2 animate-chispa"
          :class="[chispa.tamano, chispa.cor]"
          fill="currentColor"
          :style="{ '--dx': chispa.dx, '--dy': chispa.dy, '--xiro': chispa.xiro, animationDelay: chispa.atraso }"
        />
      </span>
    </section>

    <!-- vídeo de portada: só imaxe, sen texto enriba; o contido da páxina vai debaixo.
         Ao abrir a páxina entra desenfocado e sube (animate-entrada, en style.css); con movemento reducido aparece sen máis -->
    <figure class="mb-8 motion-safe:animate-entrada">
      <!-- marco do vídeo: 60 % da altura da pantalla, así debaixo aínda asoma o contido
           (h-[60vh] é un valor acordado para esta páxina, excepción á regra de non inventar valores) -->
      <div class="relative h-[60vh] min-h-60 overflow-hidden rounded-3xl bg-titulo shadow-md">
        <!-- vídeo decorativo: sen son, en bucle; aria-hidden porque non transmite información.
             Sen "autoplay": arráncase desde o script só se o usuario non pediu "movemento reducido".
             preload="none": a quen non o reproduce non se lle descarga, só ve o póster -->
        <video
          ref="video"
          class="block size-full object-cover"
          muted
          loop
          playsinline
          preload="none"
          poster="/video/inicio-poster.jpg"
          aria-hidden="true"
          tabindex="-1"
        >
          <!-- o navegador colle o primeiro formato que saiba reproducir (WebM pesa menos) -->
          <source src="/video/inicio.webm" type="video/webm" />
          <source src="/video/inicio.mp4" type="video/mp4" />
        </video>

        <!-- botón para parar/continuar o vídeo (WCAG 2.2.2: o que se move máis de 5 s ten que poder pararse) -->
        <button
          type="button"
          class="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full border border-white/60 bg-black/45 text-white hover:bg-black/70 focus-visible:outline-acento-claro"
          :aria-label="enPausa ? 'Reproducir o vídeo' : 'Pausar o vídeo'"
          :title="enPausa ? 'Reproducir vídeo' : 'Pausar vídeo'"
          @click="alternarVideo"
        >
          <Play v-if="enPausa" class="size-5" aria-hidden="true" />
          <Pause v-else class="size-5" aria-hidden="true" />
        </button>
      </div>

      <!-- crédito do vídeo (licenza Pexels: non obrigatorio, pero boa práctica). Detalles en public/video/CREDITOS.txt.
           Vai sobre unha etiqueta clara para que se lea encima da imaxe de fondo -->
      <figcaption class="mt-2 text-right text-sm">
        <span class="rounded-full bg-crema-claro/90 px-3 py-1">
          Vídeo: <a href="https://www.pexels.com/es-es/@mikhail-nilov/" target="_blank" rel="noopener noreferrer" class="underline">Mikhail Nilov</a>
          e outros autores de <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer" class="underline">Pexels</a>
        </span>
      </figcaption>
    </figure>

    <!-- estilo vidro líquido: un panel de vidro transparente con todo o contido; cada bloque de texto
         nunha píldora crema (o texto nunca vai directo sobre o vidro). O vidro vese nos ocos e aos lados -->
    <TarxetaPanel variante="vidro" etiqueta="div" class="flex flex-col gap-6">
      <!-- presentación -->
      <section class="pilula mx-auto max-w-3xl p-4 text-center md:p-8">
        <h1 class="mb-4 text-4xl leading-tight font-semibold text-titulo">Bienvenido a Sanidad Teis</h1>
        <p class="mb-4 text-xl font-semibold text-titulo">Tu centro de salud de confianza en el barrio de Teis</p>
        <p class="leading-relaxed">
          En Sanidad Teis ofrecemos atención médica cercana, profesional y accesible
          para toda la familia. Contamos con un equipo comprometido con tu bienestar
          y con las últimas herramientas digitales para facilitar la gestión de tus
          datos y citas.
        </p>
      </section>

      <!-- accesos rápidos: unha columna no móbil, tres desde md -->
      <section class="grid gap-6 md:grid-cols-3">
        <div v-for="tarxeta in tarxetas" :key="tarxeta.ruta" class="pilula flex flex-col items-start p-4 md:p-8">
          <h2 class="mb-2 text-2xl font-semibold text-titulo">{{ tarxeta.titulo }}</h2>
          <p class="mb-4 flex-1 leading-relaxed">{{ tarxeta.texto }}</p>
          <!-- motion-safe: o pequeno salto ao pasar o rato só para quen non pediu "movemento reducido" -->
          <BotonAccion :to="tarxeta.ruta" class="motion-safe:transition motion-safe:hover:-translate-y-0.5">
            {{ tarxeta.boton }}
          </BotonAccion>
        </div>
      </section>

      <!-- contacto: unha columna no móbil, dúas desde md -->
      <section class="pilula mx-auto w-full max-w-3xl p-4 md:p-8">
        <h2 class="mb-4 text-2xl font-semibold text-titulo">Información de contacto</h2>
        <ul class="grid gap-x-8 gap-y-3 leading-normal md:grid-cols-2">
          <li v-for="dato in contacto" :key="dato.nome">
            <strong class="font-semibold text-titulo">{{ dato.nome }}:</strong> {{ dato.valor }}
          </li>
        </ul>
      </section>
    </TarxetaPanel>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { Play, Pause, Sparkle } from "lucide-vue-next";
import { useauthStore } from "../store/authStore.js";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import BotonAccion from "./comun/BotonAccion.vue";

// tarxetas de acceso rápido (así o HTML da tarxeta escríbese unha soa vez)
const tarxetas = [
  { titulo: "Servicios médicos", texto: "Consultas, pediatría, enfermería, análisis clínicos y especialidades.", ruta: "/servicios-medicos", boton: "Ver servicios" },
  { titulo: "Sobre Nosotros", texto: "Conoce nuestro equipo y nuestra misión.", ruta: "/sobrenos", boton: "Ver más" },
  { titulo: "Aviso Legal", texto: "Información sobre privacidad y condiciones de uso.", ruta: "/avisolegal", boton: "Consultar" },
];

// datos de contacto
const contacto = [
  { nome: "Horario", valor: "Lunes a Viernes, 8:00 - 20:00" },
  { nome: "Dirección", valor: "Rúa de Eduardo Cabello, 12, 36216 Vigo, Pontevedra" },
  { nome: "Teléfono", valor: "986 45 12 30" },
  { nome: "Email", valor: "info@sanidadteis.gal" },
];

const video = ref(null);   // o elemento <video> da portada
const enPausa = ref(true); // empeza parado ata que se arranca (ou non) en onMounted

const authStore = useauthStore(); // sesión: nome do usuario e se hai un saúdo pendente
const mostrarSaudo = ref(false);  // true = mostrar o panel de saúdo nesta visita

// chispas do saúdo: 48 en tres ondas de 16 (cada onda sae un pouco despois da anterior), repartidas en círculo
// e máis abertas en horizontal porque o panel é ancho. Distancia, xiro e atraso varían ao chou para que non
// parezan en fila. Tres tamaños e cores da paleta (decoración); o brillo (chispa-brillo) fai que se vexan todas
const CORES_CHISPA = ["text-white", "text-acento-medio", "text-crema", "text-banda", "text-foco"];
const TAMANOS_CHISPA = ["size-5", "size-7", "size-9"];
const chispas = Array.from({ length: 48 }, (_, i) => {
  const onda = Math.floor(i / 16); // 0, 1 ou 2
  const angulo = ((i % 16) / 16) * 2 * Math.PI + onda * 0.2 + Math.random() * 0.3;
  const distancia = 110 + Math.random() * 170; // px
  return {
    dx: `${Math.round(Math.cos(angulo) * distancia * 2.4)}px`,
    dy: `${Math.round(Math.sin(angulo) * distancia)}px`,
    xiro: `${Math.round(180 + Math.random() * 360)}deg`,
    atraso: `${200 + onda * 450 + Math.round(Math.random() * 250)}ms`, // ondas aos ~0,2 s, ~0,65 s e ~1,1 s
    tamano: TAMANOS_CHISPA[i % 3],
    cor: CORES_CHISPA[i % CORES_CHISPA.length],
  };
});

// ao abrir a páxina: o vídeo só se reproduce se o usuario non pediu "movemento reducido" no seu sistema
onMounted(() => {
  // saúdo: só se se acaba de iniciar sesión; consumímolo para que ao volver a Inicio xa non saia
  if (authStore.saudoPendente) {
    mostrarSaudo.value = true;
    authStore.saudoPendente = false;
  }
  const movementoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!movementoReducido) {
    reproducir();
  }
});

// arranca o vídeo (sempre sen son: os navegadores só permiten reproducir sós os vídeos mudos)
function reproducir() {
  video.value.muted = true;
  video.value.play()
    .then(() => { enPausa.value = false; })
    .catch(() => { enPausa.value = true; }); // se o navegador o bloquea, quédase o póster e o botón ▶
}

// botón ⏸/▶: para ou continúa o vídeo
function alternarVideo() {
  if (video.value.paused) {
    reproducir();
  } else {
    video.value.pause();
    enPausa.value = true;
  }
}
</script>
