import { ref, computed, onMounted, onBeforeUnmount } from "vue";

// unha data de JS → "AAAA-MM-DD HH:MM" en hora local (o mesmo formato ca fecha + " " + hora das citas)
function aTexto(d) {
  const dous = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dous(d.getMonth() + 1)}-${dous(d.getDate())} ${dous(d.getHours())}:${dous(d.getMinutes())}`;
}

// nomes dos días en galego (getDay(): 0 = domingo). Escritos aquí porque algúns navegadores
// non traen o galego e toLocaleDateString("gl") devolvería "Tuesday"
const DIAS = ["domingo", "luns", "martes", "mércores", "xoves", "venres", "sábado"];

// o momento actual para a liña "Hoxe" das listas de citas (Citas e Área persoal).
// Actualízase cada 30 segundos mentres a páxina está aberta, así a liña vai baixando soa ao pasar o tempo
export function useAgora() {
  const agora = ref(aTexto(new Date()));
  let temporizador = null;
  onMounted(() => {
    temporizador = setInterval(() => {
      agora.value = aTexto(new Date());
    }, 30000);
  });
  onBeforeUnmount(() => clearInterval(temporizador));

  // texto da liña: "Hoxe, martes 15/12/2026 · 10:42"
  const textoAgora = computed(() => {
    const [data, hora] = agora.value.split(" ");
    const dia = DIAS[new Date(`${data}T12:00`).getDay()];
    return `Hoxe, ${dia} ${data.split("-").reverse().join("/")} · ${hora}`;
  });

  return { agora, textoAgora };
}

// as filas dunha lista de citas ordenada da máis recente á máis antiga, coa liña "Hoxe" metida no seu sitio:
// enriba as que aínda non chegaron (tamén as de máis tarde hoxe), debaixo as pasadas.
// Cada fila é { cita } ou { hoxe: true }. As datas e horas compáranse como texto ("AAAA-MM-DD HH:MM")
export function filasConHoxe(citas, agora) {
  const filas = citas.map((cita) => ({ cita }));
  const primeiraPasada = citas.findIndex((c) => `${c.fecha} ${c.hora}` < agora);
  filas.splice(primeiraPasada === -1 ? filas.length : primeiraPasada, 0, { hoxe: true });
  return filas;
}
