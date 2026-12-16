// xeración de listaxes en PDF (jsPDF + AutoTable), común para pacientes, doctores, etc.
// Os compoñentes só preparan os datos (título, cabeceiras e filas); aquí créase o documento

import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// verde da paleta (acento: #2E7D5C) en RGB, para a cabeceira da táboa (jsPDF non le as cores do CSS)
const VERDE = [46, 125, 92];

// crea un PDF cunha táboa e ábreo nunha pestana nova do navegador (para ver, imprimir ou descargar)
// - subtitulo: liña opcional baixo a data (ex: o filtro aplicado e o número de rexistros)
export const generarPDF = (titulo, cabeceiras, filas, subtitulo = "") => {
  const doc = new jsPDF();
  doc.setProperties({ title: titulo }); // título do documento (algúns visores móstrano na pestana)

  // título
  doc.setFontSize(18);
  doc.text(titulo, 14, 20);

  // data de xeración e subtítulo
  doc.setFontSize(10);
  doc.text(`Data: ${new Date().toLocaleDateString("es-ES")}`, 14, 28);
  if (subtitulo) {
    doc.text(subtitulo, 14, 34);
  }

  // táboa: AutoTable reparte as filas e engade páxinas cando fai falta
  autoTable(doc, {
    startY: subtitulo ? 40 : 35,
    head: [cabeceiras],
    body: filas,
    styles: {
      fontSize: 9,
      cellPadding: 3
    },
    headStyles: {
      fillColor: VERDE
    }
  });

  // abre o PDF nunha pestana nova. Faise dentro do clic do botón, así o navegador non o bloquea como ventá emerxente
  window.open(doc.output("bloburl"), "_blank");
};

// xustificante de asistencia dunha cita, para entregarllo ao paciente (ex.: para o traballo), en tamaño de rolo
// de impresora de tícket: 80 mm de ancho (72 mm imprimibles) e o alto xusto do contido (non se gasta papel).
// Só en negro e sen bandas de cor: estas impresoras imprimen só negro, e unha banda enchida sairía coma un bloque negro.
// Sen doutor, especialidade nin motivo: son datos de saúde (pola especialidade pódese adiviñar o tratamento).
// - cita: { paciente, dni, data, hora } (data xa en formato DD/MM/AAAA)
export const generarXustificante = ({ paciente, dni, data, hora }) => {
  const ANCHO = 80; // mm
  const MARXE = 5; // mm a cada lado: quedan 70 mm de texto, dentro dos 72 imprimibles
  const agora = new Date();
  const emision = `${agora.toLocaleDateString("es-ES")} ás ${agora.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}`;

  // debuxa todo o xustificante e devolve onde remata (y, en mm). Chámase dúas veces: a primeira só para medir
  // o alto (jsPDF ten que saber o tamaño da páxina ao crear o documento), a segunda no documento de verdade
  function debuxar(doc) {
    const medio = ANCHO / 2;
    let y = 10;
    // centro: nome e datos (os mesmos, ficticios, ca no Aviso Legal)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Sanidad Teis", medio, y, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text("Rúa de Teis, s/n · 36207 Vigo (Pontevedra)", medio, (y += 5), { align: "center" });
    doc.text("CIF: B00000000", medio, (y += 3.5), { align: "center" });
    doc.setLineWidth(0.3);
    doc.line(MARXE, (y += 3.5), ANCHO - MARXE, y);

    // título
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text("XUSTIFICANTE DE ASISTENCIA", medio, (y += 7), { align: "center" });

    // texto: pártese en liñas que caiban nos 70 mm
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const frase = `Faise constar que ${paciente}, con DNI/NIE ${dni}, asistiu a consulta neste centro o día ${data} ás ${hora}.`;
    const liñas = doc.splitTextToSize(frase, ANCHO - 2 * MARXE);
    doc.text(liñas, MARXE, (y += 7), { lineHeightFactor: 1.4 });
    y += liñas.length * 9.5 * 1.4 * 0.3528; // alto das liñas (puntos → mm)

    // data e hora de emisión (tamén serve de "hora de saída", que a cita non garda)
    doc.setFontSize(8);
    doc.text(`Emitido o ${emision}`, MARXE, (y += 3));

    // oco ao final, por se o queren selar ou asinar (sen etiqueta: case nunca se asinan)
    return y + 25;
  }

  const proba = new jsPDF({ unit: "mm", format: [ANCHO, 200] });
  const alto = debuxar(proba);
  // orientation: se o tícket é máis baixo ca ancho, jsPDF poñería a páxina apaisada e trocaría ancho e alto
  const doc = new jsPDF({ unit: "mm", format: [ANCHO, alto], orientation: alto > ANCHO ? "portrait" : "landscape" });
  doc.setProperties({ title: "Xustificante de asistencia" });
  debuxar(doc);

  // devolve false se o navegador bloqueou a pestana nova (pasa se non se abre xusto despois dun clic)
  return Boolean(window.open(doc.output("bloburl"), "_blank"));
};
