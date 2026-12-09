
//step 4.1 create this file for the data that will be shown in the page
//it is for separating the data from the logic 
// os servizos do centro: cada obxecto é unha tarxeta (foto + nome) e o seu detalle

export const servizos = [
  {
    // consulta presencial e online nunha soa tarxeta (antes eran dúas); a foto é a da presencial
    id: "consulta",
    imaxe: "/img/servizos/presencial.webp", // foto da tarxeta (créditos en public/img/servizos/CREDITOS.txt)
    tarifas: [1, 2], // ids das súas filas en backend/data/tarifas.json ("A partir de" = o prezo máis baixo; o informe médico, id 3, non conta)
    nome: "Consulta médica",
    subtitulo: "presencial / online",
    descricion: "Visita con tu médico de familia en el centro o habla con él por videollamada, sin desplazarte. Siempre con cita previa.",
    inclue: ["Diagnóstico y tratamiento", "Seguimiento de enfermedades crónicas", "Resultados de pruebas y partes de baja y alta"],
  },
  {
    id: "pediatria",
    imaxe: "/img/servizos/pediatria.webp",
    tarifas: [4, 5],
    nome: "Pediatría",
    subtitulo: "niños y adolescentes",
    descricion: "Atención médica desde el nacimiento hasta los 14 años.",
    inclue: ["Revisiones del niño sano", "Calendario de vacunas", "Consultas por enfermedad"],
  },
  {
    id: "enfermeria",
    imaxe: "/img/servizos/enfermeria.webp",
    tarifas: [6, 7, 8],
    nome: "Enfermería",
    subtitulo: "curas y vacunas",
    descricion: "Cuidados de enfermería sin necesidad de pasar por el médico.",
    inclue: ["Curas y retirada de puntos", "Vacunación de adultos", "Control de tensión y glucosa"],
  },
  {
    id: "analisis",
    imaxe: "/img/servizos/analisis.webp",
    tarifas: [9, 10],
    nome: "Análisis clínicos",
    subtitulo: "extracción de sangre",
    descricion: "Extracciones en el propio centro, de lunes a viernes por la mañana.",
    inclue: ["Análisis de sangre y orina", "Resultados en 48 horas", "Acude en ayunas si te lo indican"],
  },
];

// REQ-004: as especialidades do centro (requisitos oficiais). Mesma forma ca os servizos, así a páxina
// mostra as tarxetas e o detalle igual. Pediatría non vai aquí: xa é un dos servizos de arriba, así entre os dous
// están as seis do requisito (Oftalmoloxía, Pediatría, Cardioloxía, Dermatoloxía, Traumatoloxía, Neuroloxía).
// imaxe: foto en public/img/especialidades/ (créditos no seu CREDITOS.txt); mentres non estea, a tarxeta mostra a icona.
// icona: nome da icona de Lucide (ServiciosMedicos.vue tradúceo á icona). tarifas: [] = sen prezo "A partir de"
export const especialidades = [
  {
    id: "oftalmologia",
    imaxe: "/img/especialidades/oftalmologia.webp",
    icona: "Eye",
    tarifas: [],
    nome: "Oftalmología",
    subtitulo: "vista y salud ocular",
    descricion: "Revisión de la vista y diagnóstico de las enfermedades de los ojos.",
    inclue: ["Revisión de la agudeza visual", "Medición de la tensión ocular", "Control de cataratas y glaucoma"],
  },
  {
    id: "cardiologia",
    imaxe: "/img/especialidades/cardiologia.webp",
    icona: "HeartPulse",
    tarifas: [],
    nome: "Cardiología",
    subtitulo: "corazón y circulación",
    descricion: "Estudio y seguimiento de las enfermedades del corazón y de la tensión arterial.",
    inclue: ["Electrocardiograma", "Control de la tensión arterial", "Seguimiento tras un infarto"],
  },
  {
    id: "dermatologia",
    imaxe: "/img/especialidades/dermatologia.webp",
    icona: "ScanFace",
    tarifas: [],
    nome: "Dermatología",
    subtitulo: "piel, pelo y uñas",
    descricion: "Diagnóstico y tratamiento de los problemas de la piel, el pelo y las uñas.",
    inclue: ["Revisión de lunares", "Tratamiento del acné y los eccemas", "Consejos de protección solar"],
  },
  {
    id: "traumatologia",
    imaxe: "/img/especialidades/traumatologia.webp",
    icona: "Bone",
    tarifas: [],
    nome: "Traumatología",
    subtitulo: "huesos y articulaciones",
    descricion: "Lesiones y enfermedades de los huesos, los músculos y las articulaciones.",
    inclue: ["Esguinces y fracturas", "Dolor de espalda y de rodilla", "Valoración de radiografías"],
  },
  {
    id: "neurologia",
    imaxe: "/img/especialidades/neurologia.webp",
    icona: "Brain",
    tarifas: [],
    nome: "Neurología",
    subtitulo: "cerebro y sistema nervioso",
    descricion: "Estudio y tratamiento de las enfermedades del cerebro y del sistema nervioso.",
    inclue: ["Dolores de cabeza y migrañas", "Mareos y trastornos del equilibrio", "Seguimiento de la epilepsia"],
  },
];
