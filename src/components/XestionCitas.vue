<!-- eslint-disable vue/html-self-closing -->
<!-- eslint-disable vue/singleline-html-element-content-newline -->
<!-- eslint-disable vue/attributes-order -->
<!-- eslint-disable vue/max-attributes-per-line -->
<template>
  <!-- rounded-t-none: as esquinas de arriba rectas, para que o panel quede pegado ao menú sen oco.
       variante="vidro": panel de vidro transparente; todo o que leva texto vai dentro en píldoras crema (pilula) -->
  <TarxetaPanel etiqueta="div" variante="vidro" class="w-full rounded-t-none text-left">
    <TituloSeccion><CalendarDays class="size-5" aria-hidden="true" /> Xestión de citas</TituloSeccion>

    <!-- o formulario enteiro nunha píldora crema: as etiquetas e os textos lense ben (non van directos sobre o vidro) -->
    <form class="pilula mb-8 flex flex-col gap-4 p-4 md:p-6" @submit.prevent="guardarCita">
      <!-- fila 1: ID da cita, DNI do paciente, nome do doctor, ID do doctor e 🧹 (ningún se escribe).
           ID cita, DNI e ID doctor co mesmo ancho (md:w-60, o que precisan os _id de 24 caracteres).
           No móbil, un por fila; desde md en liña, co 🧹 aliñado abaixo cos campos -->
      <div class="flex flex-col gap-4 md:flex-row md:items-end">
        <CampoFormulario id="id" etiqueta="ID cita" class="md:w-60" v-slot="{ clases }">
          <!-- o _id que xera MongoDB: non se edita -->
          <input id="id" v-model="novaCita._id" type="text" disabled :class="[clases, 'text-center']" />
        </CampoFormulario>

        <!-- DNI e ID do doctor non se escriben: son ligazóns que abren Pacientes / Doctores, onde o seleccionado aparece
             cargado no formulario (alí se escolle ou se cambia). Sen ninguén seleccionado mostran "—".
             Parecen campos (mesma forma de píldora, campo-vidro), pero co texto verde subliñado de ligazón. Unha <label for> non pode apuntar a unha ligazón,
             por iso a etiqueta é un <span> unido con aria-labelledby -->
        <div class="flex flex-col gap-1 md:w-60">
          <span id="etiqueta-paciente" class="text-sm font-semibold text-titulo">
            DNI paciente<span class="ml-0.5 text-perigo" aria-hidden="true">*</span>
          </span>
          <!-- doctor: texto sen ligazón (non pode abrir Pacientes); o paciente cárgase co ✏️ da súa cita -->
          <span
            v-if="esDoctor"
            class="campo-vidro flex h-11 items-center justify-center border border-borde bg-desactivado px-4 text-texto-desactivado md:h-10"
            aria-labelledby="etiqueta-paciente"
          >
            {{ pacienteStore.dnipac || "—" }}
          </span>
          <RouterLink
            v-else
            to="/xestion-pacientes"
            class="campo-vidro flex h-11 items-center justify-center border border-borde bg-white px-4 text-acento underline hover:bg-acento-suave md:h-10"
            aria-labelledby="etiqueta-paciente"
            :title="pacienteStore.dnipac ? `Abrir en Pacientes (${pacienteStore.nomepac} ${pacienteStore.apelpac})` : 'Seleccionar un paciente en Pacientes'"
          >
            {{ pacienteStore.dnipac || "—" }}
          </RouterLink>
        </div>

        <!-- 🧹 do paciente: quita só o paciente do formulario, así a lista de abaixo mostra todas as citas do doctor seleccionado
             (o doctor remata cun paciente e pasa ao seguinte). Se hai unha cita cargada, péchase tamén (quitarPaciente).
             Desactivado só se non hai paciente que quitar -->
        <BotonAccion
          variante="icona"
          class="shrink-0 self-end"
          :disabled="!pacienteStore.dnipac"
          title="Quitar o paciente (ver todas as citas do doctor)"
          aria-label="Quitar o paciente do formulario"
          @click="quitarPaciente"
        >
          <BrushCleaning class="size-5" aria-hidden="true" />
        </BotonAccion>

        <CampoFormulario id="nome-doctor" etiqueta="Doctor" class="md:flex-1" v-slot="{ clases }">
          <!-- nome do doctor seleccionado (store), antes do seu ID; só se mostra, non se edita -->
          <input
            id="nome-doctor"
            :value="doctorStore._id ? `${doctorStore.nomedoc} ${doctorStore.apeldoc}` : ''"
            type="text"
            placeholder="—"
            disabled
            :class="clases"
          />
        </CampoFormulario>

        <div class="flex flex-col gap-1 md:w-60">
          <span id="etiqueta-doctor" class="text-sm font-semibold text-titulo">
            ID doctor<span class="ml-0.5 text-perigo" aria-hidden="true">*</span>
          </span>
          <RouterLink
            to="/xestion-doctores"
            class="campo-vidro flex h-11 items-center justify-center border border-borde bg-white px-4 text-acento underline hover:bg-acento-suave md:h-10 text-sm"
            aria-labelledby="etiqueta-doctor"
            :title="doctorStore._id ? `Abrir en Doctores (${doctorStore.nomedoc} ${doctorStore.apeldoc})` : 'Seleccionar un doctor en Doctores'"
          >
            {{ doctorStore._id || "—" }}
          </RouterLink>
        </div>

        <!-- 🧹 do doctor: quita só o doctor do formulario, así a lista mostra as citas do paciente seleccionado.
             Desactivado mentres se edita unha cita: sen doctor non se podería gardar.
             (Baleirar todo o formulario faino o botón Limpiar, debaixo) -->
        <!-- o doctor con sesión non o ve: el é sempre o doctor das súas citas -->
        <BotonAccion
          v-if="!esDoctor"
          variante="icona"
          class="shrink-0 self-end"
          :disabled="editando"
          title="Quitar o doctor (ver as citas do paciente)"
          aria-label="Quitar o doctor do formulario"
          @click="doctorStore.limpiarDoctor()"
        >
          <BrushCleaning class="size-5" aria-hidden="true" />
        </BotonAccion>
      </div>

      <!-- fila 2: data, hora, motivo e estado.
           Data e Hora tamén filtran a lista de abaixo (mentres non se edita): o día escollido e, se hai hora, desde esa hora.
           Por iso a data non ten "min": pódense escoller días pasados para ver as súas citas. O que non se pode
           é GARDAR unha cita nova cun día pasado: compróbase ao premer Gardar (erroData) e o erro desaparece
           en canto se escolle unha data válida -->
      <div class="flex flex-col gap-4 md:flex-row">
        <CampoFormulario id="data" etiqueta="Data" obrigatorio :erro="erroData" class="md:w-44" v-slot="{ clases }">
          <input
            id="data"
            v-model="novaCita.fecha"
            type="date"
            required
            :aria-invalid="erroData"
            :aria-describedby="erroData ? 'data-erro' : undefined"
            :disabled="esDoctor && editando"
            :class="[clases, 'text-center']"
            @input="erroData = erroData && dataPasada"
          />
        </CampoFormulario>
        <CampoFormulario id="hora" etiqueta="Hora" obrigatorio class="md:w-32" v-slot="{ clases }">
          <!-- doctor: data e hora serven de filtro, pero non se cambian ao editar unha cita -->
          <input id="hora" v-model="novaCita.hora" type="time" required :disabled="esDoctor && editando" :class="[clases, 'text-center']" />
        </CampoFormulario>
        <CampoFormulario id="motivo" etiqueta="Motivo" obrigatorio class="md:flex-1" v-slot="{ clases }">
          <!-- doctor: motivo e tarifa só os cambia o admin (o doctor só diagnóstico, tratamento e estado) -->
          <input id="motivo" v-model="novaCita.motivo" type="text" required :disabled="esDoctor" :class="clases" />
        </CampoFormulario>
        <!-- tarifa en euros: cantidade, así que á dereita e con cifras do mesmo ancho (tabular-nums) -->
        <CampoFormulario id="tarifa" etiqueta="Tarifa (€)" class="md:w-32" v-slot="{ clases }">
          <input id="tarifa" v-model="novaCita.tarifa" type="number" step="0.01" min="0" :disabled="esDoctor" :class="[clases, 'text-right tabular-nums']" />
        </CampoFormulario>
        <CampoFormulario id="estado" etiqueta="Estado" class="md:w-40" v-slot="{ clases }">
          <select id="estado" v-model="novaCita.estado" :class="clases">
            <option value="pendente">Pendente</option>
            <option value="confirmada">Confirmada</option> <!-- REQ-023 -->
            <option value="realizada">Realizada</option>
            <option value="cancelada">Cancelada</option>
            <option value="borrada">Borrada</option>  <!-- filter step1 added new option -->
          </select>
        </CampoFormulario>
      </div>
      <!-- fila 3: diagnóstico e tratamento (texto longo). No móbil un debaixo do outro; desde md lado a lado.
           Os textarea levan as súas propias clases: as de CampoFormulario teñen altura fixa e un textarea ten que crecer.
           campo-vidro dálles a sombra de campo afundido; rounded-2xl! (con "!" para gañar á píldora de campo-vidro):
           esquinas redondeadas pero non de píldora, que nun cadro alto quedaría raro -->
      <!-- admin: os dous cadros vense pero desactivados e baleiros, cun aviso no medio (o servidor non lle envía estes datos).
           aria-describedby: o aviso é tamén o que len os lectores de pantalla ao chegar ao campo -->
      <div class="flex flex-col gap-4 md:flex-row">
        <CampoFormulario v-for="campo in CAMPOS_CLINICOS" :id="campo.id" :key="campo.id" :etiqueta="campo.etiqueta" class="md:flex-1">
          <div class="relative w-full flex-1">
            <textarea
              :id="campo.id"
              v-model="novaCita[campo.id]"
              rows="3"
              :disabled="esAdmin"
              :aria-describedby="esAdmin ? 'aviso-clinicos' : undefined"
              class="campo-vidro block w-full resize-y rounded-2xl! border border-borde bg-white px-4 py-2 text-base focus:border-acento focus:ring-3 focus:ring-acento-claro focus:outline-none disabled:resize-none disabled:bg-desactivado"
            ></textarea>
            <p v-if="esAdmin" class="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 px-4 text-center text-sm font-semibold text-texto-desactivado" aria-hidden="true">
              <Lock class="size-4 shrink-0" aria-hidden="true" /> Datos clínicos: non visibles para o administrador
            </p>
          </div>
        </CampoFormulario>
        <p v-if="esAdmin" id="aviso-clinicos" class="sr-only">Datos clínicos: non visibles para o administrador</p>
      </div>

      <!-- botóns, centrados: no móbil un debaixo do outro a todo o ancho; desde md en liña e do mesmo ancho (md:w-27) -->
      <div class="flex flex-col items-center gap-4">
        <!-- erro da data, enriba de Gardar (coma nas outras páxinas) -->
        <CaixaErros v-if="erroData">
          <p id="data-erro" role="alert">
            A data non pode ser anterior a hoxe. Exemplo: {{ formatearData(hoxe) }} ou posterior
          </p>
        </CaixaErros>
        <div class="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center md:gap-4">
          <!-- axuda de Gardar ("Para gardar falta…"): tooltip co rato (pointer-fine + group-hover);
               sen rato, o texto vese debaixo dos botóns. Os lectores de pantalla len o de abaixo (aria-describedby) -->
          <span class="group relative flex md:inline-flex" :class="motivoNonGardar ? 'cursor-not-allowed' : ''">
            <BotonAccion
              tipo="submit"
              class="w-full disabled:pointer-events-none md:w-27"
              :disabled="motivoNonGardar !== ''"
              :aria-describedby="motivoNonGardar ? 'axuda-gardar' : undefined"
            >
              Gardar
            </BotonAccion>
            <span
              v-if="motivoNonGardar"
              class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-xl bg-titulo px-3 py-2 text-sm whitespace-nowrap text-white pointer-fine:group-hover:block"
              aria-hidden="true"
            >
              {{ motivoNonGardar }}
            </span>
          </span>
          <!-- Limpiar ao lado de Gardar (onde xa está a man); fai o mesmo que 🧹 -->
          <BotonAccion variante="secundario" class="w-full md:w-27" @click="limpiarFormCita">Limpiar</BotonAccion>
          <!-- REQ-027: Eliminar a cita cargada (✏️). Coma en Pacientes: só aparece editando, e a pregunta "Seguro…?"
               ten Cancelar marcado, así un clic sen querer non borra nada -->
          <!-- só o admin pode eliminar citas (plan de roles; a API tamén o comproba) -->
          <BotonAccion
            v-if="editando && esAdmin"
            variante="perigo"
            class="w-full md:w-27"
            title="Eliminar a cita"
            :disabled="gardando"
            @click="eliminarCita(citas.find((x) => x._id === novaCita._id))"
          >
            Eliminar
          </BotonAccion>
        </div>
        <!-- texto da axuda debaixo dos botóns: visible por defecto e oculto só cando hai rato (pointer-fine) -->
        <p v-if="motivoNonGardar" id="axuda-gardar" class="text-sm pointer-fine:hidden">{{ motivoNonGardar }}</p>
      </div>
    </form>

    <!-- barra da listaxe (unha soa píldora): á esquerda a icona e de quen son as citas; á dereita o botón
         "Opcións", que abre un panel coas tres caixas (ordenar, todas, borradas). No móbil o botón baixa á seguinte liña.
         Esc pecha o panel; un clic fóra tamén (pecharOpcionsFora) -->
    <div class="pilula mb-4 flex flex-wrap items-center gap-3 px-4 py-2" @keydown.esc="opcionsAbertas = false">
      <h2 class="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-lg font-semibold text-titulo">
        <ClipboardList class="size-5 shrink-0" aria-hidden="true" />
        <template v-if="modoLista === 'todas'">Todas as citas</template>
        <!-- sen paciente pero con doctor: as citas dese doctor -->
        <template v-else-if="modoLista === 'doctor'">
          Citas de
          <span class="rounded-full bg-banda px-3 py-0.5">{{ doctorStore.nomedoc }} {{ doctorStore.apeldoc }}</span>
          ({{ doctorStore.espedoc }})
        </template>
        <template v-else-if="modoLista === 'paciente'">
          Citas de
          <!-- só o nome destacado -->
          <span class="rounded-full bg-banda px-3 py-0.5">{{ pacienteStore.nomepac }} {{ pacienteStore.apelpac }}</span>
          ({{ pacienteStore.dnipac }})
        </template>
        <template v-else>Ningún paciente nin doctor seleccionado</template>
      </h2>

      <!-- menú despregable de opcións: un botón (aria-expanded di se está aberto) e un panel con caixas de verificación.
           Entre parénteses, cantas opcións están marcadas -->
      <div ref="caixaOpcions" class="relative ml-auto">
        <BotonAccion
          variante="secundario"
          :aria-expanded="opcionsAbertas"
          aria-controls="opcions-lista"
          @click="opcionsAbertas = !opcionsAbertas"
        >
          <SlidersHorizontal class="size-5" aria-hidden="true" /> Opcións ({{ opcionsActivas }})
          <ChevronDown class="size-4 transition-transform" :class="opcionsAbertas ? 'rotate-180' : ''" aria-hidden="true" />
        </BotonAccion>
        <!-- panel: píldora crema que desenfoca o que ten detrás (vai enriba da táboa); z-10, por debaixo do menú fixo (z-20) -->
        <fieldset
          v-show="opcionsAbertas"
          id="opcions-lista"
          class="pilula absolute top-full right-0 z-10 mt-2 flex w-72 flex-col gap-3 p-4 backdrop-blur-md"
        >
          <legend class="sr-only">Opcións da lista de citas</legend>
          <!-- marcado: a lista mostra todas as citas do sistema (todos os pacientes e doctores) -->
          <!-- só para o admin (os demais só ven as súas citas) -->
          <label v-if="esAdmin" class="flex items-center gap-2 text-sm"><input v-model="mostrarTodas" type="checkbox" class="size-4 shrink-0 accent-acento" /> Mostrar todas as citas</label>
          <!-- marcado: da lista que se está vendo (paciente, doctor ou todas), só as citas de hoxe -->
          <label class="flex items-center gap-2 text-sm"><input v-model="soHoxe" type="checkbox" class="size-4 shrink-0 accent-acento" /> Ver citas de hoxe</label>
          <!-- marcado: ao gardar unha cita que pasa a Realizada ábrese o seu xustificante (lémbrase neste ordenador) -->
          <label class="flex items-center gap-2 text-sm"><input v-model="imprimirAoRealizar" type="checkbox" class="size-4 shrink-0 accent-acento" /> Imprimir o xustificante ao realizar unha cita</label>
          <label class="flex items-center gap-2 text-sm"><input v-model="mostrarBorradas" type="checkbox" class="size-4 shrink-0 accent-acento" /> Mostrar as citas borradas</label>
        </fieldset>
      </div>
    </div>

    <!-- sen "todas" e sen paciente nin doctor seleccionado non hai lista que mostrar: como escoller un -->
    <p v-if="!modoLista" class="pilula w-fit px-4 py-2 text-sm italic">
      Selecciona un paciente (en Pacientes, ✏️ ou 🔍) ou un doctor (en Doctores, ✏️) para ver as súas citas, ou marca "Mostrar todas as citas" en Opcións.
    </p>
    <template v-else>

      <!-- filtro por data (e hora) do formulario: dicimos que a lista está filtrada, coma en Pacientes -->
      <!-- "Ver citas de hoxe" marcado: avisamos de que a lista está filtrada -->
      <p v-if="soHoxe" class="pilula mb-2 w-fit px-4 py-2 text-sm italic">
        Mostrando só as citas de hoxe, {{ formatearData(hoxe) }} (Opcións → Ver citas de hoxe)
      </p>
      <p v-if="filtroData" class="pilula mb-2 w-fit px-4 py-2 text-sm italic">
        Mostrando as citas do {{ formatearData(novaCita.fecha) }}{{ novaCita.hora ? ` desde as ${novaCita.hora}` : "" }}
        (filtradas pola Data{{ novaCita.hora ? " e a Hora" : "" }} do formulario)
      </p>

      <!-- no móbil a táboa desprázase en horizontal dentro do seu contedor (non a páxina enteira).
           O contedor é unha píldora crema; a táboa mantén a grella completa (guía de estilo) -->
      <div v-if="citasLista.length > 0" class="pilula overflow-x-auto p-2">
        <table class="w-full border-collapse text-sm">
          <caption class="sr-only">{{ modoLista === "todas" ? "Todas as citas" : modoLista === "doctor" ? "Citas do doctor" : "Citas do paciente" }}</caption>
          <thead class="bg-acento-suave text-titulo">
            <tr>
              <th v-for="cabeceira in cabeceiras" :key="cabeceira" scope="col" class="border border-acento-claro p-3 font-semibold">
                {{ cabeceira }}
              </th>
            </tr>
          </thead>
          <tbody>
            <!-- filas: as citas e, no seu sitio, a liña "Hoxe" (enriba as que aínda non chegaron, debaixo as pasadas) -->
            <template v-for="fila in filasTaboa" :key="fila.cita?._id ?? 'hoxe'">
              <tr v-if="fila.hoxe">
                <!-- unha cela que ocupa toda a fila, co texto no medio entre dúas liñas
                     (no móbil a táboa é máis ancha ca a pantalla: hai que desprazala para velo) -->
                <td :colspan="cabeceiras.length" class="border border-acento-claro bg-acento-suave px-3 py-1.5">
                  <div class="flex items-center gap-3 font-semibold text-titulo">
                    <span class="h-0.5 flex-1 rounded bg-acento" aria-hidden="true"></span>
                    <span class="whitespace-nowrap">{{ textoAgora }}</span>
                    <span class="h-0.5 flex-1 rounded bg-acento" aria-hidden="true"></span>
                  </div>
                </td>
              </tr>
              <!-- cada cita: a súa fila e, debaixo, a fila do detalle (diagnóstico e tratamento enteiros) -->
              <template v-else v-for="c in [fila.cita]" :key="c._id">
                <!-- a fila é o control que abre ou pecha o detalle (só se a cita ten algún texto): clic fóra dos botóns,
                     ou co teclado (Tab ata a fila e Enter ou Espazo). aria-expanded di aos lectores de pantalla se está aberto;
                     o title explica o clic a quen non o saiba. Contorno de foco verde por dentro da fila (-outline-offset) -->
                <tr
                  class="bg-white"
                  :class="temTexto(c) ? 'cursor-pointer hover:bg-acento-suave focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-foco' : ''"
                  :tabindex="temTexto(c) ? 0 : undefined"
                  :title="temTexto(c) ? (abertas.has(c._id) ? 'Clic para pechar o diagnóstico e o tratamento' : 'Clic para ver o diagnóstico e o tratamento') : undefined"
                  :aria-expanded="temTexto(c) ? abertas.has(c._id) : undefined"
                  :aria-controls="temTexto(c) ? `detalle-${c._id}` : undefined"
                  @click="alternarDetalle(c, $event)"
                  @keydown.enter.self="alternarDetalle(c, $event)"
                  @keydown.space.self.prevent="alternarDetalle(c, $event)"
                >
                  <!-- datas e horas centradas; o texto á esquerda -->
                  <td class="border border-acento-claro p-3 text-center">{{ formatearData(c.fecha) }}</td>
                  <td class="border border-acento-claro p-3 text-center">{{ c.hora }}</td>
                  <!-- DNI do paciente só con "todas as citas" (se non, todas son do paciente do título) -->
                  <td v-if="modoLista !== 'paciente'" class="border border-acento-claro p-3 text-center">{{ c.pacienteDNI }}</td>
                  <!-- doctorId vén "populado" do backend: é o doctor enteiro, non só o _id -->
                  <!-- doctor con sesión: o nome do paciente (vén do servidor) no sitio do doctor, que sería sempre el mesmo -->
                  <td v-if="esDoctor" class="border border-acento-claro p-3">{{ c.nomePaciente || "(paciente non atopado)" }}</td>
                  <template v-else>
                    <td class="border border-acento-claro p-3">{{ c.doctorId ? `${c.doctorId.nomedoc} ${c.doctorId.apeldoc}` : "(doctor eliminado)" }}</td>
                    <td class="border border-acento-claro p-3">{{ c.doctorId?.espedoc }}</td>
                  </template>
                  <td class="border border-acento-claro p-3">{{ c.motivo }}</td>
                  <td class="border border-acento-claro p-3">{{ c.estado }}</td>
                  <!-- textos longos (non para o admin: non os recibe): só unha liña con "…" (enteiros, no detalle de debaixo).
                       min-w-22: a columna mide como mínimo 88 px (así a táboa do admin, con todas as columnas e catro botóns, aínda cabe);
                       w-0 min-w-full: o texto non fai a columna máis ancha (se non, mediría o ancho da liña enteira) -->
                  <template v-if="!esAdmin">
                    <td class="border border-acento-claro p-3">
                      <div class="min-w-22"><span class="block w-0 min-w-full truncate">{{ c.diagnostico }}</span></div>
                    </td>
                    <td class="border border-acento-claro p-3">
                      <div class="min-w-22"><span class="block w-0 min-w-full truncate">{{ c.tratamiento }}</span></div>
                    </td>
                  </template>
                  <!-- cantidade: á dereita e con cifras do mesmo ancho -->
                  <td class="border border-acento-claro p-3 text-right tabular-nums">{{ formatearTarifa(c.tarifa) }}</td>
                  <!-- p-1.5: a metade de marxe ca as outras celas, para que o botón non faga as filas tan altas -->
                  <td class="border border-acento-claro p-1.5">
                    <!-- botóns en sitios fixos (iguais en todas as filas, así aliñan): ✏️ á esquerda, 🗑️ no medio (só o admin),
                         🖨 á dereita. Cando unha cita non ten 🖨, un oco do mesmo tamaño garda o seu sitio.
                         ✏️ carga a cita no formulario para editala; 🗑️ elimínaa (REQ-027, pedindo confirmación).
                         O estado "Borrada" segue existindo: sirve para marcar unha cita sen borrala de verdade -->
                    <!-- repeat(n, auto): cada sitio mide o que o botón (grid-cols-3 deixaría encoller os sitios a 0 e a táboa
                         apertaría a columna ata que os botóns saísen da cela) -->
                    <div class="mx-auto grid w-fit gap-2" :class="esAdmin ? 'grid-cols-[repeat(3,auto)]' : 'grid-cols-[repeat(2,auto)]'">
                      <BotonAccion variante="icona" title="Editar" :aria-label="`Editar a cita do ${formatearData(c.fecha)} ás ${c.hora}`" @click="editarCita(c)">
                        <Pencil class="size-4" aria-hidden="true" />
                      </BotonAccion>
                      <BotonAccion v-if="esAdmin" variante="icona-perigo" title="Eliminar" :disabled="gardando" :aria-label="`Eliminar a cita do ${formatearData(c.fecha)} ás ${c.hora}`" @click="eliminarCita(c)">
                        <Trash2 class="size-4" aria-hidden="true" />
                      </BotonAccion>
                      <!-- 🖨 xustificante de asistencia (tícket de 80 mm): só nas citas realizadas (o estado da lista é o gardado) -->
                      <BotonAccion
                        v-if="c.estado === 'realizada'"
                        variante="icona"
                        title="Imprimir o xustificante de asistencia"
                        :aria-label="`Imprimir o xustificante de asistencia da cita do ${formatearData(c.fecha)} ás ${c.hora}`"
                        @click="imprimirXustificante(c)"
                      >
                        <Printer class="size-4" aria-hidden="true" />
                      </BotonAccion>
                      <span v-else class="size-11 md:size-10" aria-hidden="true" />
                    </div>
                  </td>
                </tr>
                <!-- detalle: diagnóstico (metade esquerda) e tratamento (metade dereita), enteiros. A fila sempre está,
                     pero pechada mide 0: a animación da altura vai no div de dentro (grella de 0fr a 1fr) -->
                <tr v-if="temTexto(c)" :id="`detalle-${c._id}`">
                  <td :colspan="cabeceiras.length" class="p-0" :class="abertas.has(c._id) ? 'border border-acento-claro' : 'border-0'">
                    <div
                      class="grid transition-[grid-template-rows] duration-400 ease-in-out motion-reduce:transition-none"
                      :class="abertas.has(c._id) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                    >
                      <div class="min-h-0 overflow-hidden">
                        <!-- sticky left-0 e max-w: no móbil a táboa é máis ancha ca a pantalla; así o detalle queda á vista -->
                        <dl class="sticky left-0 grid max-w-[calc(100vw-5rem)] grid-cols-1 gap-4 bg-acento-suave/40 p-4 md:max-w-none md:grid-cols-2 md:gap-6">
                          <div>
                            <dt class="font-semibold text-titulo">Diagnóstico</dt>
                            <dd class="mt-1 wrap-anywhere whitespace-pre-line">{{ c.diagnostico || "—" }}</dd>
                          </div>
                          <div>
                            <dt class="font-semibold text-titulo">Tratamento</dt>
                            <dd class="mt-1 wrap-anywhere whitespace-pre-line">{{ c.tratamiento || "—" }}</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </td>
                </tr>
              </template>
            </template>
          </tbody>
        </table>
      </div>
      <p v-else class="pilula w-fit px-4 py-2">{{ filtroData ? "Non hai citas para ese día e hora." : soHoxe ? "Non hai citas hoxe." : modoLista === "todas" ? "Non hai citas." : modoLista === "doctor" ? "Este doctor aínda non ten citas." : "Este paciente aínda non ten citas." }}</p>
    </template>
  </TarxetaPanel>
</template>

<script setup>

/// Zona de declaracións

import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { getCitas, saveCita, modifyCita, deleteCita } from "../api/citas.js";
import { getPacienteByDni } from "../api/pacientes.js";
import { getMiDoctor } from "../api/doctores.js";
import { useauthStore } from "../store/authStore.js";
import { usePacienteStore } from "../store/pacienteStore.js";
import { useDoctorStore } from "../store/doctorStore.js";
import { alertaExito, alertaError, alertaConfirmacion, alertaInfo, alertaEliminar } from "../utils/alertas.js";
import { CalendarDays, ClipboardList, BrushCleaning, Pencil, Printer, Trash2, SlidersHorizontal, ChevronDown, Lock } from "lucide-vue-next";
import TarxetaPanel from "./comun/TarxetaPanel.vue";
import TituloSeccion from "./comun/TituloSeccion.vue";
import CampoFormulario from "./comun/CampoFormulario.vue";
import BotonAccion from "./comun/BotonAccion.vue";
import CaixaErros from "./comun/CaixaErros.vue";
import { generarXustificante } from "../utils/pdf.js";
import { useAgora, filasConHoxe } from "../utils/agora.js"; // a liña "Hoxe" da lista

// cabeceiras da táboa (así o <th> escríbese unha soa vez); con "todas as citas" ou coas dun doctor
// engádese a columna do DNI do paciente (nas dun paciente sobra: todas son súas)
// O doctor con sesión ve "Paciente" (nome) no sitio de Doctor e Especialidade, que serían sempre os seus
const cabeceiras = computed(() => [
  "Data", "Hora",
  ...(modoLista.value !== "paciente" ? ["DNI paciente"] : []),
  ...(esDoctor.value ? ["Paciente"] : ["Doctor", "Especialidade"]),
  "Motivo", "Estado",
  ...(esAdmin.value ? [] : ["Diagnóstico", "Tratamiento"]), // o admin non ve os datos clínicos
  "Tarifa", "Accións",
]);

// plan de roles: o admin xestiona todas as citas; o doctor só as súas e só diagnóstico, tratamento e estado
// (non crea nin elimina citas). A API comproba o mesmo: isto só adapta a páxina
const authStore = useauthStore();
const esAdmin = computed(() => authStore.esAdmin);
const esDoctor = computed(() => authStore.esDoctor);

// paciente e doctor seleccionados nas súas páxinas (Pinia): de aquí sae para quen e con quen é a cita
const pacienteStore = usePacienteStore();
const doctorStore = useDoctorStore();

// data de hoxe como texto "AAAA-MM-DD" (o mesmo formato que fecha), en hora local
const agora = new Date();
const hoxe = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, "0")}-${String(agora.getDate()).padStart(2, "0")}`;

const citas = ref([]); // todas as citas da BD (na táboa só se ven as do paciente seleccionado)
const gardando = ref(false); // bloquea Gardar mentres se envía a cita
const editando = ref(false); // true cando hai unha cita cargada (✏️): Gardar modifícaa en vez de crear outra
// checkbox "Ordenar por data": true = a lista vai da cita máis afastada no futuro á máis antiga, co separador "Hoxe"
// (o separador "Hoxe" engádese despois)
const mostrarTodas = ref(false); // true = a táboa mostra todas as citas do sistema, non só as do paciente seleccionado
const soHoxe = ref(false); // true = só as citas de hoxe (caixa "Ver citas de hoxe")
// true = ao gardar unha cita que pasa a Realizada, ábrese o seu xustificante. É unha preferencia deste ordenador
// (localStorage: segue ao día seguinte; non é un dato persoal, así que non vai na sesión)
const imprimirAoRealizar = ref(localStorage.getItem("sanidad_imprimir_xustificante") === "si");
watch(imprimirAoRealizar, (si) => localStorage.setItem("sanidad_imprimir_xustificante", si ? "si" : "non"));
const mostrarBorradas = ref(false); // filtrar step 2.1 variable for the checkbox =>  true = a táboa tamén mostra as citas borradas 

// menú "Opcións" da lista (as tres caixas de arriba van dentro dun panel despregable)
const opcionsAbertas = ref(false); // true = o panel está aberto
const caixaOpcions = ref(null);    // o botón Opcións e o seu panel (para pechalo cun clic fóra)
// cantas opcións están marcadas (móstrase no botón: "Opcións (1)")
const opcionsActivas = computed(() => [mostrarTodas.value, soHoxe.value, imprimirAoRealizar.value, mostrarBorradas.value].filter(Boolean).length);

// campos da cita que se editan no formulario
const CAMPOS = ["fecha", "hora", "motivo", "estado", "diagnostico", "tratamiento", "tarifa"];
// os dous campos clínicos do formulario (o admin veos desactivados, cun aviso)
const CAMPOS_CLINICOS = [
  { id: "diagnostico", etiqueta: "Diagnóstico" },
  { id: "tratamiento", etiqueta: "Tratamiento" },
];
// copia dos datos da cita tal como se cargou (✏️), para saber se hai cambios sen gardar; null se é unha cita nova
const copiaOrixinal = ref(null);

// datos do formulario. Paciente e doctor NON se copian aquí: lense sempre en directo dos stores
// (así a páxina mostra sempre quen está seleccionado agora, non quen o estaba ao abrila).
// Ao editar unha cita engádeselle o seu _id (vese en "ID cita" e úsase para modificala)
const novaCita = reactive({
  fecha: "",
  hora: "",
  motivo: "",
  estado: "pendente",
  diagnostico: "",
  tratamiento: "",
  tarifa: "",
});

// data coa que se cargou a cita ao editala (✏️): ao editar pódese deixar a data pasada como estaba
const dataOrixinal = ref("");

// true cando se premeu Gardar cunha data pasada: marca o campo en vermello e mostra o erro.
// Desaparece en canto se escolle unha data válida (@input do campo) ou se baleira o formulario
const erroData = ref(false);

// true se a data escollida é anterior a hoxe e non é a que xa tiña a cita que se está editando
// (só se comproba ao premer Gardar: mentres tanto pódense escoller días pasados para filtrar a lista)
const dataPasada = computed(() =>
  novaCita.fecha !== "" &&
  novaCita.fecha < hoxe &&
  !(editando.value && novaCita.fecha === dataOrixinal.value)
);

// que citas mostra a táboa: "todas" (caixa marcada), "paciente" (as do paciente seleccionado),
// "doctor" (sen paciente, as do doctor seleccionado) ou "" (ningún seleccionado: non hai lista)
const modoLista = computed(() => {
  if (mostrarTodas.value) return "todas";
  if (pacienteStore.dnipac) return "paciente";
  if (doctorStore._id) return "doctor";
  return "";
});

// true se a lista se filtra pola Data (e Hora) do formulario: hai data e non se está editando
// (ao editar, o formulario ten a data da cita cargada e a lista non debe cambiar)
const filtroData = computed(() => !editando.value && novaCita.fecha !== "");

// citas da táboa, ordenadas por data e hora, segundo modoLista
// (doctorId vén "populado": é o doctor enteiro, por iso comparamos o seu _id)
const citasLista = computed(() =>
  citas.value
    .filter((c) =>
      modoLista.value === "todas" ||
      (modoLista.value === "paciente" && c.pacienteDNI === pacienteStore.dnipac) ||
      (modoLista.value === "doctor" && c.doctorId?._id === doctorStore._id)
    )
    // sempre da máis afastada no futuro á máis antiga (REQ-026; antes había unha caixa para cambiar a orde)
    .sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora))
    // filtro do formulario: só o día escollido e, se hai hora, desde esa hora ("14:00" → 14:00, 14:30…).
    // Compárase como texto: vale porque as datas son "AAAA-MM-DD" e as horas "HH:MM"
    .filter((c) => !filtroData.value || (c.fecha === novaCita.fecha && (!novaCita.hora || c.hora >= novaCita.hora)))
    .filter((c) => !soHoxe.value || c.fecha === hoxe) // "Ver citas de hoxe"
    .filter((c) => mostrarBorradas.value || c.estado !== "borrada")  // filter step 2.2 goes through a list and keeps only the items that pass a test. now incl. the new variable too
);

// citas co detalle aberto (os seus _id); un Set, así poden estar abertas varias á vez
const abertas = ref(new Set());

// true se a cita ten diagnóstico ou tratamento (só esas teñen detalle)
function temTexto(cita) {
  return Boolean(cita.diagnostico || cita.tratamiento);
}

// abre ou pecha o detalle dunha cita (clic na fila, ou Enter / Espazo coa fila enfocada).
// Na fila non fai nada se o clic foi nun botón (✏️, 🗑️) ou se se está seleccionando texto para copialo
function alternarDetalle(cita, evento) {
  if (!temTexto(cita)) return;
  if (evento && (evento.target.closest("button, a") || window.getSelection()?.toString())) return;
  const novas = new Set(abertas.value);
  if (novas.has(cita._id)) {
    novas.delete(cita._id);
  } else {
    novas.add(cita._id);
  }
  abertas.value = novas; // un Set novo: así Vue ve o cambio
}

// a hora actual (para a liña "Hoxe") e as filas da táboa con esa liña no seu sitio
const { agora: agoraTexto, textoAgora } = useAgora(); // (agora xa é o nome da data de hoxe, máis arriba)
const filasTaboa = computed(() => filasConHoxe(citasLista.value, agoraTexto.value));


// por que non se pode gardar aínda ("" se xa se pode); móstrase como axuda sobre o botón
const motivoNonGardar = computed(() => {
  if (gardando.value) return "Gardando…";
  // o doctor non crea citas: só completa as súas (✏️)
  if (esDoctor.value && !editando.value) return "Escolle unha cita da lista (✏️) para engadir o diagnóstico, o tratamento ou o estado";
  const falta = [];
  if (!pacienteStore.dnipac) falta.push("paciente (selecciónao en Pacientes)");
  if (!doctorStore._id) falta.push("doctor (selecciónao en Doctores)");
  if (!novaCita.fecha) falta.push("Data");
  if (!novaCita.hora) falta.push("Hora");
  if (novaCita.motivo.trim() === "") falta.push("Motivo");
  return falta.length ? "Para gardar falta: " + falta.join(", ") : "";
});

/// Zona de ciclo de vida

// ao abrir a páxina: carga as citas (paciente e doctor lense directamente dos stores)
onMounted(async () => {
  // doctor con sesión: el é o doctor do formulario (desde a súa ficha, GET /api/doctores/me) e non se cambia
  if (esDoctor.value) {
    try {
      doctorStore.seleccionarDoctor(await getMiDoctor());
    } catch (error) {
      console.error("Erro ao cargar a ficha do doctor:", error);
      alertaError("Non se puideron cargar os teus datos de doctor. Contacte coa clínica.");
    }
  }
  await cargarDatos();
});

// clic en calquera sitio fóra do botón Opcións e do seu panel: péchao
function pecharOpcionsFora(evento) {
  if (opcionsAbertas.value && !caixaOpcions.value?.contains(evento.target)) {
    opcionsAbertas.value = false;
  }
}
onMounted(() => document.addEventListener("click", pecharOpcionsFora));
onBeforeUnmount(() => document.removeEventListener("click", pecharOpcionsFora)); // ao saír da páxina deixamos de escoitar

/// Zona de métodos ou funcións

// botón Gardar: modifica a cita cargada (pedindo confirmación) ou garda unha nova para o paciente e doctor seleccionados
async function guardarCita() {
  if (motivoNonGardar.value !== "") {
    return; // (por se se preme Enter cun dato sen cubrir)
  }
  // unha cita nova non pode ter unha data pasada (a que se edita pode conservar a súa): marcamos o erro e non gardamos
  if (dataPasada.value) {
    erroData.value = true;
    document.getElementById("data")?.focus();
    return;
  }
  // o doctor atende a cita de hoxe: ao gardar pasa a Realizada soa (ver vaiRealizarse). Por iso aquí gardar
  // sen cambios tamén vale (atendeu ao paciente sen escribir nada: diagnóstico e tratamento son opcionais)
  const realizar = vaiRealizarse();
  if (editando.value) {
    // se non se cambiou nada non hai nada que gardar
    if (!haiCambiosSenGardar() && !realizar) {
      alertaInfo("Non hai cambios que gardar.");
      return;
    }
    // pedimos confirmación, dicindo o que vai pasar; ao confirmar xa non se mostra mensaxe de éxito (o cambio vese na táboa)
    const pregunta = realizar
      ? `Gardar e marcar como Realizada a cita de ${pacienteStore.nomepac} ${pacienteStore.apelpac} (hoxe ás ${novaCita.hora})?`
      : `Seguro que queres gardar os cambios da cita do ${formatearData(novaCita.fecha)} ás ${novaCita.hora}?`;
    const confirmacion = await alertaConfirmacion(pregunta);
    if (!confirmacion.isConfirmed) {
      return;
    }
    if (realizar) {
      novaCita.estado = "realizada";
    }
  }
  // pasa agora a Realizada (antes non o estaba)? Entón, se está marcada a opción, imprímese o xustificante
  const orixinal = editando.value ? citas.value.find((c) => c._id === novaCita._id) : null;
  const pasaARealizada = novaCita.estado === "realizada" && orixinal?.estado !== "realizada";
  const citaGardada = { fecha: novaCita.fecha, hora: novaCita.hora, pacienteDNI: pacienteStore.dnipac, nomePaciente: `${pacienteStore.nomepac} ${pacienteStore.apelpac}` };
  // datos que se envían: os campos da cita + o paciente e o doctor seleccionados (sen o _id: vai na URL ao modificar)
  const datos = { ...datosFormulario(), pacienteDNI: pacienteStore.dnipac, doctorId: doctorStore._id };
  gardando.value = true;
  try {
    if (editando.value) {
      await modifyCita(novaCita._id, datos);
    } else {
      await saveCita(datos);
      alertaExito("Cita gardada correctamente."); // crear non pide confirmación, así que si se avisa
    }
    // baleiramos só os datos da cita: paciente e doctor seguen seleccionados para poder dar outra cita
    baleirarCita();
    // o doctor rematou co paciente: quitámolo, así a lista volve ser a das súas citas e escolle o seguinte
    if (esDoctor.value) {
      pacienteStore.limpiarPaciente();
    }
  } catch (error) {
    console.error("Erro ao gardar a cita:", error);
    if (error.response?.status === 404) {
      // o backend comproba que o paciente existe (pode que se borrase despois de seleccionalo)
      alertaError("Non existe ningún paciente con ese DNI.");
    } else {
      alertaError("Erro ao gardar a cita. Contacte co administrador do sistema.");
    }
    return;
  } finally {
    gardando.value = false;
  }
  await cargarDatos(); // a cita nova ou modificada aparece na táboa
  if (pasaARealizada && imprimirAoRealizar.value) {
    await imprimirXustificante(citaGardada);
  }
}

// o doctor garda unha cita de HOXE sen tocar o Estado e esta aínda está Pendente ou Confirmada: atendeuna, así que
// pasa a Realizada soa. Se cambiou o Estado á man (ex.: Cancelada, ou volver a Pendente por un erro), respéctase.
// Só o doctor (o admin marca o estado á man) e só o día da cita (a calquera hora: pode atender antes de tempo)
function vaiRealizarse() {
  if (!esDoctor.value || !editando.value || novaCita.fecha !== hoxe) return false;
  const orixinal = citas.value.find((c) => c._id === novaCita._id);
  return Boolean(orixinal) && novaCita.estado === orixinal.estado && ["pendente", "confirmada"].includes(orixinal.estado);
}

// botón ✏️: carga a cita no formulario para editala. O seu paciente e o seu doctor pasan a ser os seleccionados,
// así o formulario mostra (e garda) os correctos. Se hai cambios sen gardar, pregunta antes
async function editarCita(cita) {
  if (!(await confirmarDescartar())) {
    return;
  }
  // con "todas as citas" a cita pode ser doutro paciente: seleccionámolo (a cita só garda o DNI, así que
  // pedimos o nome ao backend). Se non, ao gardar a cita pasaría ao paciente que estaba seleccionado
  if (cita.pacienteDNI !== pacienteStore.dnipac) {
    try {
      pacienteStore.seleccionarPaciente(await getPacienteByDni(cita.pacienteDNI));
    } catch (error) {
      console.error("Erro ao cargar o paciente da cita:", error);
      alertaError(error.response?.status === 404
        ? "O paciente desta cita xa non existe."
        : "Non se puido cargar o paciente da cita. Contacte co administrador do sistema.");
      return;
    }
  }
  baleirarCita();
  CAMPOS.forEach((campo) => {
    novaCita[campo] = cita[campo] ?? "";
  });
  dataOrixinal.value = cita.fecha; // para permitir gardala sen cambiar a data aínda que xa pasase
  novaCita._id = cita._id;
  if (cita.doctorId) {
    doctorStore.seleccionarDoctor(cita.doctorId); // doctorId vén "populado": é o doctor enteiro
  } else {
    doctorStore.limpiarDoctor(); // o doctor xa non existe: haberá que escoller outro para gardar
  }
  editando.value = true;
  copiaOrixinal.value = fotoFormulario(); // para saber despois se se cambiou algo
  window.scrollTo({ top: 0, behavior: "smooth" }); // sube ao principio da páxina para ver o formulario
}

// 🧹 do paciente: quita só o paciente (a lista pasa a mostrar as citas do doctor).
// Se hai unha cita cargada péchase tamén, porque sen paciente non se podería gardar; se ten cambios sen gardar, pregunta antes
async function quitarPaciente() {
  if (editando.value) {
    if (!(await confirmarDescartar())) {
      return;
    }
    baleirarCita();
  }
  pacienteStore.limpiarPaciente();
}

// botón Limpiar: baleira o formulario e deselecciona paciente e doctor (punto 8).
// (os dous 🧹 de arriba quitan só o paciente ou só o doctor)
// Se hai datos sen gardar, pregunta antes
async function limpiarFormCita() {
  if (!(await confirmarDescartar())) {
    return;
  }
  baleirarCita();
  pacienteStore.limpiarPaciente();
  if (!esDoctor.value) {
    doctorStore.limpiarDoctor(); // o doctor con sesión segue sendo o doctor do formulario
  }
}

// botóns 🗑️ (táboa) e Eliminar (formulario): elimina a cita da BD despois de confirmar (REQ-027).
// Sen mensaxe de éxito (xa se confirmou e a fila desaparece); se era a cita cargada, baleira o formulario
// (o paciente e o doctor seguen seleccionados, así a lista non cambia)
async function eliminarCita(cita) {
  if (!cita || gardando.value) {
    return; // xa hai un gardado ou borrado en curso
  }
  // alertaEliminar: botón vermello "Eliminar" e Cancelar seleccionado; Swal devolve un obxecto (isConfirmed)
  // o admin non ve os datos clínicos, pero o servidor dille se os hai: avisamos de que se borrarán con ela
  const aviso = cita.temDatosClinicos ? " Esta cita ten datos clínicos (diagnóstico ou tratamento), que tamén se borrarán." : "";
  const confirmacion = await alertaEliminar(`Seguro que queres eliminar a cita do ${formatearData(cita.fecha)} ás ${cita.hora}?${aviso}`);
  if (!confirmacion.isConfirmed) {
    return;
  }
  gardando.value = true;
  try {
    await deleteCita(cita._id);
    citas.value = citas.value.filter((c) => c._id !== cita._id); // quítaa da lista
    if (editando.value && novaCita._id === cita._id) {
      baleirarCita(); // se non, Gardar intentaría modificar unha cita que xa non existe
    }
  } catch (error) {
    console.error("Erro ao eliminar a cita:", error);
    alertaError("Erro ao eliminar a cita. Contacte co administrador do sistema.");
  } finally {
    gardando.value = false;
  }
}

// 🖨 xustificante de asistencia dunha cita realizada (botón da fila, ou ao gardar se está marcada a opción):
// só paciente, DNI, data e hora (sen doutor, especialidade, motivo, tarifa nin textos: datos de saúde).
// Despois de gardar, o navegador pode bloquear a pestana nova (xa pasou tempo desde o clic): entón ofrecemos un botón
async function imprimirXustificante(cita) {
  const xerar = () => generarXustificante({
    paciente: cita.nomePaciente || "(paciente non atopado)",
    dni: cita.pacienteDNI,
    data: formatearData(cita.fecha),
    hora: cita.hora,
  });
  if (!xerar()) {
    const resposta = await alertaConfirmacion("O navegador non deixou abrir o xustificante. Queres abrilo agora?", "Xustificante de asistencia");
    if (resposta.isConfirmed) xerar();
  }
}

// Zona de funcións auxiliares

// carga todas as citas da BD; se falla avisa en vez de deixar a táboa baleira sen máis
async function cargarDatos() {
  try {
    citas.value = await getCitas();
  } catch (error) {
    console.error("Erro ao cargar as citas:", error);
    alertaError("Non se puido cargar a lista de citas. Contacte co administrador do sistema.");
  }
}

// baleira os datos da cita e sae do modo edición (non toca o paciente nin o doctor seleccionados)
function baleirarCita() {
  CAMPOS.forEach((campo) => {
    novaCita[campo] = campo === "estado" ? "pendente" : "";
  });
  delete novaCita._id; // un _id baleiro faría fallar a seguinte cita nova
  editando.value = false;
  copiaOrixinal.value = null;
  dataOrixinal.value = "";
  erroData.value = false;
}

// os campos da cita do formulario, sen o _id
function datosFormulario() {
  return Object.fromEntries(CAMPOS.map((campo) => [campo, novaCita[campo]]));
}

// "foto" da cita do formulario (e do seu doctor) como texto, para comparala coa cita cargada
function fotoFormulario() {
  return JSON.stringify({ ...datosFormulario(), doctorId: doctorStore._id });
}

// hai datos no formulario que se perderían?
// - cita cargada (✏️): se algo cambiou desde que se cargou
// - cita nova: se se escribiu algo (ou se cambiou o estado)
function haiCambiosSenGardar() {
  if (copiaOrixinal.value !== null) {
    return fotoFormulario() !== copiaOrixinal.value;
  }
  return ["fecha", "hora", "motivo", "diagnostico", "tratamiento", "tarifa"].some((campo) => String(novaCita[campo]).trim() !== "")
    || novaCita.estado !== "pendente";
}

// se hai datos sen gardar, pregunta se se descartan. Devolve true se se pode continuar
async function confirmarDescartar() {
  if (!haiCambiosSenGardar()) {
    return true;
  }
  const confirmacion = await alertaConfirmacion("Hai datos sen gardar que se perderán. Queres descartalos?");
  return confirmacion.isConfirmed;
}

// 25 → "25,00 €" (baleiro se a cita non ten tarifa)
function formatearTarifa(tarifa) {
  return tarifa === null || tarifa === undefined || tarifa === ""
    ? ""
    : Number(tarifa).toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

// "2026-11-20" → "20/11/2026"
function formatearData(data) {
  return data ? data.split("-").reverse().join("/") : "";
}
/* if i had to filter in text insted of a checkbox, it would be similar. 
first add a ref variable that makes the page rework itself when value changes:
    const buscar = ref(""); // o que se escribe na caixa de busca

Then normalize the value of the input and add it to a filter:
    .filter((c) => c.motivo.toLowerCase().includes(buscar.value.toLowerCase()))
also adjust the input type: 
    <input v-model="buscar" type="text" placeholder="Buscar por motivo" />

in case of a input type="select" 
    .filter((c) => filtroEstado.value === "" || c.estado === filtroEstado.value)
 */

</script>


