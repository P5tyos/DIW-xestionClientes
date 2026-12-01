<template>
  <!-- título de sección: unha píldora crema (vidro líquido; antes a banda verde). Se se lle pasa algo
       no slot "accion" (ex: botón PDF), vai á dereita -->
  <div class="mb-4 flex items-center gap-4">
    <h2 class="flex flex-1 items-center justify-center gap-2 pilula py-2 text-xl font-semibold text-titulo">
      <slot />
    </h2>
    <slot name="accion" />
  </div>
</template>
