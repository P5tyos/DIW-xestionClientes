<!-- eslint-disable vue/singleline-html-element-content-newline -->
<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <div class="w-full px-4 py-8 text-left md:px-8 md:py-12">
    <!-- estilo vidro líquido: panel de vidro transparente co título, cada apartado e o aviso en píldoras crema
         (coma Política de privacidade). REQ-005: texto de demostración, non asesoramento legal -->
    <TarxetaPanel variante="vidro" class="mx-auto flex max-w-3xl flex-col gap-6">
      <h1 class="pilula p-4 text-4xl font-semibold text-titulo md:p-8">Aviso Legal</h1>

      <!-- cada apartado escríbese unha soa vez (os textos están no script) -->
      <section v-for="apartado in apartados" :key="apartado.titulo" class="pilula p-4 md:p-8">
        <h2 class="mb-2 text-xl font-semibold text-titulo">{{ apartado.titulo }}</h2>
        <p v-for="parrafo in apartado.parrafos" :key="parrafo" class="mb-3 leading-relaxed last:mb-0">{{ parrafo }}</p>
        <!-- apartado de protección de datos: ligazón á Política de privacidade -->
        <p v-if="apartado.politica" class="leading-relaxed">
          Puede consultar los detalles en nuestra
          <RouterLink to="/politica-privacidad" class="underline">Política de privacidad y confidencialidad</RouterLink>.
        </p>
      </section>

      <!-- aviso destacado (o mesmo deseño ca en Política) -->
      <p class="rounded-2xl border border-acento bg-acento-suave px-4 py-3 leading-relaxed md:px-8">
        <strong class="font-semibold text-titulo">Importante:</strong> Este texto tiene carácter informativo y forma
        parte de un proyecto didáctico. Los datos de la empresa son ficticios y el contenido no sustituye un aviso
        legal real ni el asesoramiento de un profesional del derecho.
      </p>
    </TarxetaPanel>
  </div>
</template>

<script setup>
import TarxetaPanel from "./comun/TarxetaPanel.vue";

// apartados do aviso legal (texto de demostración, REQ-005). Os datos da empresa son inventados
// e están marcados como ficticios. "politica: true" engade a ligazón á Política de privacidade
const apartados = [
  {
    titulo: "Datos identificativos",
    parrafos: [
      "Titular del sitio web: Sanidad Teis (centro de salud ficticio, creado con fines didácticos).",
      "Dirección: Rúa de Teis, s/n, 36207 Vigo (Pontevedra). CIF: B00000000 (ficticio).",
      "Correo electrónico de contacto: admin@sanidadteis.com.",
    ],
  },
  {
    titulo: "Objeto del sitio web",
    parrafos: [
      "Este sitio web presenta los servicios y especialidades de Sanidad Teis y permite gestionar pacientes, doctores y citas.",
      "La información sobre servicios, especialidades y tarifas es orientativa y puede cambiar sin previo aviso.",
    ],
  },
  {
    titulo: "Condiciones de uso",
    parrafos: [
      "El acceso a este sitio web implica la aceptación de estas condiciones. La persona usuaria se compromete a hacer un uso correcto del sitio y a no introducir datos falsos o de terceros sin su consentimiento.",
      "Las cuentas de usuario son personales. Cada persona es responsable de mantener su contraseña en secreto.",
    ],
  },
  {
    titulo: "Propiedad intelectual",
    parrafos: [
      "Los textos y el diseño de este sitio pertenecen a Sanidad Teis, salvo los recursos de terceros que se indican a continuación.",
      "El vídeo de la página de inicio procede de Pexels (licencia Pexels) y las fotografías de los servicios, de Unsplash (licencia Unsplash). Los iconos son de Lucide (licencia ISC).",
    ],
  },
  {
    titulo: "Protección de datos",
    parrafos: [
      "Los datos personales que se introducen en este sitio se tratan de forma confidencial y solo para gestionar la atención sanitaria.",
    ],
    politica: true,
  },
  {
    titulo: "Responsabilidad",
    parrafos: [
      "Sanidad Teis no se hace responsable de los daños derivados de un uso indebido del sitio web ni de interrupciones del servicio por causas técnicas.",
      "La información de este sitio no sustituye la consulta con un profesional sanitario.",
    ],
  },
  {
    titulo: "Legislación aplicable",
    parrafos: [
      "Este aviso legal se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales de Vigo.",
    ],
  },
];
</script>
