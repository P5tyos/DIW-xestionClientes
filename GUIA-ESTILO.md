# Guía de estilo · Sanidad Teis

Regras de deseño para toda a aplicación. Todas as páxinas usan **só** estes valores, a través das clases de Tailwind.
As cores defínense unha vez en `src/style.css` (`@theme`) e convértense en clases (`bg-acento`, `text-titulo`…).
O aspecto é **vidro líquido** (sección 6): paneis de vidro transparente sobre un fondo fixo, texto en píldoras crema
e botóns de xel. As clases do vidro tamén están en `src/style.css` e vense todas xuntas na páxina oculta `/maqueta`.

Regra xeral: **nada de valores inventados** (`w-[123px]`, `text-[17px]`, cores hex nas plantillas).
Excepcións:
- Os anchos fixos dos campos de formato fixo (DNI, ID, teléfono, selects), que se mediron para o seu contido.
- Os valores das clases de vidro (sombras, raios de 20 e 28 px, transparencias): defínense unha soa vez en `style.css`.

---

## 1. Cores

Paleta verde de 5 tons (do máis claro ao máis escuro): `#A8D5BA` · `#6BBF8A` · `#4B9B6E` · `#2E7D5C` · `#1B5E3A`,
máis un ton moi claro da mesma familia (`#EEF7F1`) para fondos suaves, e dous cremas (coma a luz da imaxe de fondo)
para que non sexa todo verde.

| Nome (clase) | Valor | Uso |
|---|---|---|
| `acento` | `#2E7D5C` | Xel do botón principal, ligazóns, texto dos botóns de vidro, subliñado do menú activo, borde do campo con foco, marco da tarxeta escollida |
| `acento-escuro` | `#1B5E3A` | Parte baixa e hover do xel principal |
| `titulo` | `#1B5E3A` | Títulos, etiquetas, texto do menú, texto sobre `banda` |
| `banda` | `#A8D5BA` | Fila cargada no formulario (táboas), nome destacado en Citas |
| `acento-claro` | `#A8D5BA` | Bordes de táboa, liña verde das barras (menú abaixo, pé arriba), anel de foco dos campos |
| `foco` | `#4B9B6E` | Contorno de foco ao navegar co teclado |
| `acento-medio` | `#6BBF8A` | **Só decoración**: non leva texto enriba nin se usa como cor de texto |
| `acento-suave` | `#EEF7F1` | Cabeceiras de táboa, hover das filas, teselas e avisos verdes suaves |
| `crema` | `#FBF5EA` | Píldoras, barras e botóns de vidro (parte baixa), hover dos botóns de vidro |
| `crema-claro` | `#FFFBF4` | Parte alta das píldoras e dos botóns de vidro (lado da luz) |
| `texto` | `#3a4a41` | Texto normal |
| `perigo` | `#a63d3d` | **Único vermello**: erros, asterisco de obrigatorio, xel de Eliminar, iconas de erro |
| `perigo-suave` | `#fdecec` | Fondo de campo con erro e da caixa de erros |
| `borde` | `#767676` | Borde dos campos e marco discontinuo dos botóns desactivados |
| `desactivado` | `#f1f4f2` | Fondo de campos e botóns desactivados |
| `texto-desactivado` | `#5f6b65` | Texto de campos e botóns desactivados |

Contraste comprobado (mínimo **4.5:1** para texto, **3:1** para liñas e contornos):
branco sobre `acento` 5.0 · `titulo` sobre branco 7.8 · `titulo` sobre `banda` 4.8 · `acento` sobre `acento-suave` 4.6 ·
`perigo` sobre branco 6.3 e sobre `perigo-suave` 5.5 · `borde` sobre branco 4.5 · `foco` sobre branco 3.4 ·
`titulo` sobre `crema` 7.1 · `acento` sobre `crema` 4.6 · `texto` sobre `crema` 8.7 · `perigo` sobre `crema` 5.8 ·
texto branco sobre o xel verde ≥ 4.8 na zona do texto (mesmo sobre fondo branco).
`#6BBF8A` e `#4B9B6E` non chegan a 4.5 con ningún texto, por iso non levan texto.
Sobre `crema` o `acento` queda xusto no límite: os importes e textos destacados van en `titulo`.

**Excepcións:**
- O vermello do logo (corazón, `#e63946`) é parte do logo, non da interface: non se usa para nada máis.
- O marco do vídeo de Inicio mide `h-[60vh]` (60 % da altura da pantalla, acordado para esa páxina).
- A imaxe de fondo (`src/assets/fondo-vidro.webp`, xerada con IA) ten os seus propios tons de verde e crema.

## 2. Tipografía

- Fonte do sistema (`font-sans`): sen descargas nin cuestións legais.
- Tamaño base **16 px**. Escala (só estes):

| Clase | Tamaño | Uso |
|---|---|---|
| `text-sm` | 14 px | Etiquetas, notas, táboas, mensaxes de erro |
| `text-base` | 16 px | Texto normal, campos, botóns |
| `text-xl` | 20 px | Títulos de sección |
| `text-2xl` | 24 px | Títulos de tarxeta |
| `text-4xl` | 36 px | Título principal da páxina (`h1`) |

- Dous pesos: `font-normal` e `font-semibold`.

## 3. Espazos (múltiplos de 4 px)

| Clase | Valor | Uso |
|---|---|---|
| `gap-2` | 8 px | Entre etiqueta e campo, entre botóns de icona |
| `gap-4` | 16 px | Entre campos dunha fila, entre filas, entre botóns |
| `mb-6` / `gap-6` | 24 px | Entre bloques (formulario → listaxe, píldoras dentro dun panel) |
| `p-8` (`p-4` en móbil) | 32 px | Dentro dos paneis e das píldoras grandes |

## 4. Esquinas e sombras

| Elemento | Forma |
|---|---|
| Botóns e campos dunha liña | Píldora (raio de 999 px, nas clases de vidro) |
| Píldoras crema (`pilula`) | 20 px |
| Paneis de vidro (`panel-vidro`) | 28 px |
| Textareas, teselas, caixa de erros, tarxetas altas (días da Axenda) | `rounded-2xl` (16 px) |
| Tooltip de Gardar | `rounded-xl` (12 px) |
| Vídeo de Inicio | `rounded-3xl` (24 px) |

- **Unha soa luz** para toda a pantalla: a da imaxe de fondo, **arriba á esquerda**. Por iso todas as sombras caen
  **abaixo á dereita**, e o aro de cristal brilla máis arriba á esquerda.
- Levan sombra os paneis, as píldoras, as barras e os botóns (os xeles cunha sombra da súa cor).
  Os campos levan unha sombra por dentro (parecen afundidos). As sombras están nas clases de vidro, non nas plantillas.

## 5. Compoñentes

### Botóns (`BotonAccion`; altura 44 px en móbil, 40 px en escritorio: `h-11 md:h-10`)
| Variante | Clase de vidro | Uso |
|---|---|---|
| `principal` | `gel-acento` (xel verde translúcido, texto branco) | Gardar, Entrar, Pedir cita, Aceptar das alertas |
| `secundario` | `vidro-boton text-acento` (vidro crema) | Limpiar, PDF, Cancelar das alertas |
| `perigo` | `gel-perigo` (xel vermello) | Eliminar |
| `icona` | `vidro-boton`, redondo `size-11 md:size-10`, icona en `titulo` | 🔍 🧹 ✏️ ‹ › 👁 |
| `icona-perigo` | `vidro-boton`, icona en `perigo` | 🗑️ das táboas |

Comúns: `px-5 text-base font-semibold`, foco `focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco`.
Botóns de acción dos formularios (Gardar, Limpiar, Eliminar): todos do mesmo ancho, `md:w-27` (108 px); no móbil, todo o ancho (`w-full`).
- **Premido** (`:active`): o botón baixa 1–2 px cara á súa sombra, a sombra case desaparece e o interior escurece.
- **Desactivado**: plano (sen sombra nin brillo), fondo `desactivado`, texto `texto-desactivado` e **marco discontinuo** `borde`,
  para que se note que non se pode usar. O cursor é `not-allowed`.
- Cor só para o significado: verde só na acción principal, vermello só en Eliminar; o resto, vidro crema.

### Iconas
- Conxunto **Lucide** (`lucide-vue-next`, licenza ISC), en lugar de emoji: igual en todos os sistemas e coa cor da paleta.
- Tamaño 20 px (`size-5`), cor `currentColor` (colle a do botón). A icona leva `aria-hidden`; o botón leva `aria-label`.

### Campos (`CampoFormulario`; altura 44 px en móbil, 40 px en escritorio)
- Normal: `campo-vidro px-4 border border-borde bg-white text-base` (forma de píldora e sombra por dentro).
- Foco: `focus:border-acento focus:outline-none focus:ring-3 focus:ring-acento-claro` (o anel segue funcionando co `campo-vidro`).
- Erro: `border-perigo bg-perigo-suave` + anel `ring-perigo`.
- Desactivado: `bg-desactivado text-texto-desactivado`.
- Textarea: as mesmas clases máis `rounded-2xl!` (unha píldora nun cadro alto quedaría rara) e altura libre.
- Etiqueta: `text-sm font-semibold text-titulo`, enriba do campo. Obrigatorio: `*` en `text-perigo`.
  Excepción: nos formularios onde todos os campos son obrigatorios (Acceso, Rexistro) non se pon o `*` (o atributo `required` segue avisando aos lectores de pantalla).

### Caixa de erros (`CaixaErros`, enriba de Gardar)
`rounded-2xl border border-perigo bg-perigo-suave text-perigo text-sm px-4 py-2`. Cada erro cun exemplo válido.
(Marco fino arredor, non só á esquerda: un borde só nun lado curvábase nas esquinas redondeadas.)

### Título de sección (`TituloSeccion`)
Unha píldora crema: `pilula text-titulo text-xl font-semibold text-center py-2 mb-4`.

### Táboas (grella completa)
- Contedor: unha píldora crema `pilula overflow-x-auto p-2` (no móbil a táboa desprázase dentro dela).
- Táboa: `w-full text-sm`. Celas (`th`, `td`): `border border-acento-claro p-3`. Cabeceira: `bg-acento-suave font-semibold text-titulo`.
- Cela de Accións: `p-1.5` (a metade), para que os botóns non fagan as filas tan altas.

### Paneis (`TarxetaPanel`)
| Variante | Clase | Uso |
|---|---|---|
| `pilula` (por defecto) | Píldora crema case opaca | Bloques con texto (ex.: detalle de Servicios) |
| `vidro` | `panel-vidro`: vidro case transparente co aro de cristal | O panel de cada páxina; o texto vai dentro en píldoras |

Marxe interior `p-4 md:p-8`. Nas páxinas de xestión o panel leva `rounded-t-none` (pegado ao menú).

### Barras (menú e pé)
`barra-vidro`: vidro esmerillado crema case opaco (88 % + desenfoque), texto `titulo`, liña `border-acento-claro`
(abaixo no menú, arriba no pé). Páxina actual subliñada en `acento`. Desde `md` son fixas (`sticky`).

### Tarxeta ou día escollido
Marco verde grosso `border-2! border-acento!` (o `!` gaña ao marco branco do vidro). Non se usa o xel verde nas tarxetas altas:
a parte de arriba do xel é máis clara e o texto branco non chegaría a 4.5:1.

### Alertas (SweetAlert, `utils/alertas.js`)
Panel `pilula` con desenfoque detrás, título en `titulo`, botóns co mesmo estilo ca `BotonAccion`
(Aceptar xel verde, Cancelar vidro crema, Eliminar xel vermello). Iconas: `perigo` en erros e borrados, `acento` no resto.
As clases do panel levan `!` porque o CSS de SweetAlert gaña ás nosas clases.

## 6. Vidro líquido

Clases (`@utility` en `src/style.css`; só afectan aos elementos que as usan):

| Clase | Que é |
|---|---|
| `fondo-vidro` | Capa fixa coa imaxe de fondo (en `App.vue`, detrás de todo) |
| `panel-vidro` | Panel de vidro case transparente co aro de cristal |
| `pilula` | Píldora crema para texto, formularios e táboas |
| `campo-vidro` | Forma de píldora e sombra afundida dos campos |
| `gel-acento` / `gel-perigo` | Botóns de xel verde / vermello |
| `vidro-boton` | Botón de vidro crema (secundario, iconas, chips, días) |
| `barra-vidro` | Barra esmerillada do menú e do pé |
| `tarxeta-iris` | Tarxeta irisada (só na maqueta; como moito unha por pantalla) |

Regras:
- **O texto nunca vai directo sobre o vidro transparente**: vai nunha píldora crema (`pilula`). O vidro vese nos ocos e nos bordos.
- **O fondo vai nunha capa fixa** (`position: fixed`), non con `background-attachment: fixed` (non funciona en iPhone),
  e **nunca se desenfoca**: só os paneis desenfocan o que teñen detrás.
- **Unha soa luz** (arriba á esquerda): sombras abaixo á dereita.
- **Cor só para o significado**: verde na acción principal e no escollido, vermello en erros e Eliminar; o resto, vidro e crema.
- Un `filter` nun elemento pai estraga o `backdrop-filter` (o desenfoque) dos fillos: as animacións con `filter`
  (ex.: `animate-entrada`) van nas tarxetas, nunca no panel de vidro.

## 7. Disposición e móbil

**Primeiro móbil** (como traballa Tailwind): as clases sen prefixo son para o teléfono; `md:` (desde 768 px) cambia o que faga falta para escritorio.
Exemplo: `flex flex-col md:flex-row` = unha columna no móbil, fila no escritorio.

- Ancho da páxina: o mesmo en todas, máximo 1280 px (`max-w-7xl` no contedor de `App.vue`).
- **Formularios:** no móbil, un campo por fila coa etiqueta enriba; desde `md`, as filas acordadas.
  Campos de formato fixo (DNI, ID, teléfono, data, selects, radios) con ancho fixo en escritorio; no móbil ocupan todo o ancho.
- **Botóns de Gardar / Limpiar / Eliminar:** no móbil, un debaixo do outro e a todo o ancho, os tres á mesma distancia (`gap-3`, `md:gap-4`);
  desde `md`, en liña.
- **Menú:** no móbil, botón ☰ que abre o menú en vertical; desde `md`, o menú normal en liña.
- **Táboas:** no móbil, desprazamento horizontal dentro da propia táboa (`overflow-x-auto` nun contedor), sen que se desprace a páxina enteira.
  (Alternativa para máis adiante: cada fila como tarxeta.)
- **Axuda de Gardar ("Para gardar falta…"):** nas pantallas táctiles non hai "pasar o rato", así que o texto móstrase **debaixo do botón**
  en vez de só ao pasar o rato; tamén o len así os lectores de pantalla.

## 8. Aliñamento (requisito do profesor)

Texto á esquerda · números, DNI, ID, datas e teléfonos centrados (`text-center`) · importes á dereita (`text-right tabular-nums`).

## 9. Accesibilidade (non negociable)

- Contraste ≥ 4.5:1 en todo texto (tamén sobre o vidro: por iso o texto vai en píldoras crema).
- Foco visible en todo o que se pode usar co teclado (o contorno `foco` vese sobre crema, vidro e barras).
- Elementos clicables de polo menos 44 × 44 px no móbil (40 × 40 en escritorio).
- O que se move máis de 5 s pódese parar; respectar "movemento reducido".
- O estado non se indica só coa cor: os botóns desactivados levan tamén o marco discontinuo, e a fila cargada ten un texto oculto para lectores de pantalla.
