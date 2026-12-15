import { ref, onMounted, onBeforeUnmount } from "vue";

const DURACION_MS = 400; // a mesma ca duration-400 dos templates

// textos que, pechados, ocupan unha liña con "…" e se abren enteiros cun clic, con animación
// (usado por TextosCita.vue na Área persoal e TextoPregable.vue na táboa de Citas).
// raiz: a ref do elemento que contén os textos, marcados con data-texto
export function usePregable(raiz) {
  const aberto = ref(false); // true = textos enteiros
  const recortado = ref(true); // true = unha liña con "…"
  const longo = ref(false); // true se algún texto non cabe nunha liña (só entón se pode abrir)

  // hai texto agochado? Só se pode saber cos textos recortados (abertos vense enteiros)
  function medir() {
    if (!recortado.value || !raiz.value) return;
    longo.value = [...raiz.value.querySelectorAll("[data-texto]")].some((t) => t.scrollHeight > t.clientHeight + 1);
  }

  // mide ao empezar e cada vez que cambia o ancho (ex.: xirar o móbil): o que cabe no escritorio pode non caber no móbil
  let observador = null;
  let temporizador = null;
  onMounted(() => {
    observador = new ResizeObserver(medir);
    observador.observe(raiz.value);
  });
  onBeforeUnmount(() => {
    observador?.disconnect();
    clearTimeout(temporizador);
  });

  // abre ou pecha os textos
  function alternar(evento) {
    if (!longo.value) return;
    // está seleccionando texto para copialo: non pechar (o botón da frecha pecha sempre)
    if (aberto.value && !evento.target.closest("button") && window.getSelection()?.toString()) return;
    clearTimeout(temporizador);
    aberto.value = !aberto.value;
    if (aberto.value) {
      recortado.value = false;
    } else {
      // o "…" volve ao rematar a animación: antes, o texto cortaríase de golpe
      temporizador = setTimeout(() => {
        recortado.value = true;
      }, DURACION_MS);
    }
  }

  return { aberto, recortado, longo, medir, alternar };
}
