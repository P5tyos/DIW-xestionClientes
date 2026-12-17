# Pendente segundo REQUISITOS_PROYECTO.md (documento oficial do profesor, versión do 03/12/2026)

Revisado contra a app o 09/12/2026. O documento oficial manda sobre as decisións anteriores.

## Feito (09/12/2026)
- [x] REQ-001: ligazóns a **Política de privacidade** e **Rexistro** no pé (Rexistro só sen sesión iniciada)
- [x] REQ-013: a **data de nacemento** é obrigatoria no formulario de pacientes (o modelo non cambia)
- [x] REQ-023: estado **Confirmada** nas citas
- [x] REQ-026: citas ordenadas **da máis recente á máis antiga** sempre (a caixa "Ordenar por data" quitouse o 15/12/2026)

## Rexistro e roles (feito o 09/12/2026, probado: SC-002, SC-003, SC-004)
- [x] REQ-009: DNI **e correo** únicos (a ruta responde 409 dicindo cal; índices `unique` no modelo Usuario)
- [x] REQ-010: quen non é doctor nin paciente gárdase co **rol baleiro** (`""` no `enum`; `rol` xa non é `required`)
- [x] REQ-011 / SC-003: o rol da sesión depende de **con que se entra** (DNI de paciente → paciente, correo de doctor → doctor);
      o admin segue sendo admin
- Na BD do profe: os índices `unique` só se crean se non hai contas co DNI ou o correo repetidos

## Citas
- [x] REQ-027: **eliminar** citas desde a páxina (🗑️ en cada fila e "Eliminar" no formulario, con confirmación) — 09/12/2026
- [x] **O admin non ve o diagnóstico nin o tratamento** de ninguén, por privacidade (feito o 17/12/2026; o profe pediuno outra vez).
      - API (`citas.rutas.js`): non envialos ao admin (ocultalos só na páxina non abonda) e, ao modificar unha cita,
        **conservar os gardados** (o PUT do admin é un Replace: sen isto borraríanse) e ignorar os que envíe.
      - Páxina (`XestionCitas.vue`): para o admin, sen eses dous campos nin as súas columnas.
      - Decidido: só os escribe o doutor da cita; unha cita nova do admin empeza sen eles; ao eliminar, o admin
        recibe só un aviso de que a cita ten datos clínicos (`temDatosClinicos`), nunca o texto.
- O estado **Borrada** queda (é un extra noso: os extras non se quitan)
- [x] O borrado de citas só para o **admin** (ver "Plan de roles" abaixo, paso 3) — 10/12/2026.
      O profe dixo ata agora que unha cita non se borra porque é unha proba; o requisito REQ-027 di o contrario

## Contido e datos
- [x] REQ-004: as especialidades en Servicios médicos, na mesma grella ca os servizos (5 tarxetas con detalle; Pediatría xa é un servizo) — 09/12/2026
- [x] REQ-004: as **5 fotos** das especialidades (600×338 .webp; en `CREDITOS.txt` só o autor, sen ligazóns)
- [x] REQ-005: **Aviso Legal** con texto de demostración (datos ficticios e aviso "Importante") — 09/12/2026
- [x] REQ-018: o **correo do doctor** é obrigatorio no formulario (o modelo non cambia) — 09/12/2026

## Preguntar ao profe
- [x] Sección 6: os extras (Tarifas, Axenda, deseño de vidro, saúdo con chispas, `/maqueta`) **aprobados polo profe** (é DIW: a app ten que ser agradable de usar)

## Lembrar
- `.env` non vai en Git: en cada ordenador fai falta `JWT_SECRET=...`

## Documentación e probas (09/12/2026)
- [x] README en castelán: posta en marcha, `.env`, primeira vez cunha BD existente, usuarios de proba e funcionalidades engadidas
- [x] Persoa de proba **Doctor Paciente** (SC-003): ficha de paciente (DNI 11223344B) e de doutor (doctor.paciente@sanidadteis.com),
      conta con contrasinal `abc123`; co DNI entra coma paciente e co correo coma doutor (probado)

## Plan de roles e autenticación (acordado o 10/12/2026; feito e probado)
Base: o material do profe (`descarga Authenticacion/`: `autenticacion.js`, `doctores.rutas.js`, `doctores.js`,
`index.js`, `NavBar.vue`, `XestionDoctores.vue`, `usuarios.rutas.js` e os PDF da UD9). O que se copia vai adaptado
ao noso código (nomes en galego, estilo de vidro); os extras non se quitan.

### Que ve cada rol
| | Sen sesión | Sen clasificar (`""`) | Paciente | Doctor | Admin |
|---|---|---|---|---|---|
| Páxinas públicas (Inicio, Servizos, Tarifas, Sobre nós, Aviso, Política) | si | si | si | si | si |
| **Área persoal** (14/12/2026) | non | non | **os seus datos e as súas citas, de lectura** | **os seus datos de doctor** e, se é paciente, **os de paciente e as súas citas** (15/12/2026) | os seus datos de paciente, se os ten |
| **Pacientes** | non (ligazón oculta) | non | non (ligazón oculta) | non (ligazón oculta) | todo |
| **Doctores** | non | non | non (ligazón oculta) | non (a súa ficha está na Área persoal, 15/12/2026) | todo |
| **Citas** | non | non | non (están na Área persoal) | as súas | todas |
| **Axenda** | non | non | só as súas citas | si | si |

### Detalles por rol
- **Sen sesión e sen clasificar:** as ligazóns de xestión ocúltanse e as páxinas redirixen a Acceso (sen sesión) ou a Inicio.
- **Paciente → Área persoal** (acordado na clase, 14/12/2026; substitúe a ficha de lectura en Pacientes): os seus datos
  nunha lista `dl` e, debaixo, unha tarxeta por cita (data, hora, doutor, especialidade, estado, tarifa, diagnóstico e
  tratamento), da máis recente á máis antiga, sen as borradas. Pacientes, Doctores e Citas quedan ocultas.
  Dúas seccións separadas (15/12/2026): **"Os meus datos de doctor"** (só co rol doctor) e **"Os meus datos de paciente"**
  coas súas citas (só se ten ficha de paciente co DNI da súa conta). Un doctor ve así as súas citas persoais sen pechar
  sesión (`GET /api/pacientes/me` e `GET /api/citas/me`); o admin tamén entra e ve os seus datos de paciente, se os ten.
  Sen ningunha das dúas fichas: "Non tes ficha de paciente nin de doctor na clínica."
- **Paciente → Axenda:** só as súas citas, sen as columnas DNI e Paciente; ábrese na súa próxima cita.
- **Sesión** (14/12/2026): remata ao pechar a pestana (`sessionStorage`) ou ás 8 h (péchase soa e vai a Acceso).
- **Doctor → a súa ficha:** na Área persoal ("Os meus datos de doctor", lista `dl`). Doctores é só para o admin (15/12/2026).
- **Doctor → Citas:**
  - cárgase **el mesmo como doutor** automaticamente (desde o seu token); o 🧹 do doutor non se ve e non se pode cambiar;
  - a lista mostra **só as súas citas**; ✏️ carga a cita **co seu paciente** (así escolle o paciente);
  - **só pode cambiar Diagnóstico, Tratamento e Estado** (o resto de campos desactivados);
  - na lista, a columna "Doctor" pasa a ser **"Paciente" co nome** do paciente.
- **"Mostrar todas as citas"** (en Opcións): **só para o admin**.
- **Eliminar citas** (🗑️ e "Eliminar"): **só para o admin**, oculto para os demais e rexeitado pola API.

### Pasos
1. [x] **Middleware** `backend/middleware/autenticacion.js` (do profe): `autenticar` (Bearer + `jwt.verify` → 401)
       e `permitirRoles(...)` (→ 403). Tamén: o servidor non arranca se falta `JWT_SECRET` (coma no seu código).
2. [x] **Enviar o token** en cada petición protexida: `configAutenticacion()` nos `src/api/*.js` (`Authorization: Bearer …`).
3. [x] **Protexer as rutas da API** (10/12/2026, probado con cada rol; un doctor tamén pode ver un paciente polo DNI se ten unha cita con el):
       - pacientes: `GET /me` para o paciente (polo DNI do token); o resto só admin;
       - doctores: `GET /me` para o doctor (polo correo do token); o resto só admin;
       - citas: `GET` filtrado segundo o rol (doctor → as súas; paciente → as súas, e do doutor só o nome e a especialidade; admin → todas);
         `PUT` do doctor só nas súas citas e só `diagnostico`, `tratamiento`, `estado`; `DELETE` só admin.
4. [x] **Nome do paciente nas citas** (10/12/2026; Axenda xa o usa, xa non pide a lista de pacientes): `GET /api/citas` engade `nomePaciente` a cada cita (unha consulta máis aos pacientes;
       o modelo non cambia). Fai falta porque o doctor xa non poderá pedir a lista de pacientes; tamén o usa Axenda.
5. [x] **Router** (10/12/2026): `meta: { roles: [...] }` nas rutas de xestión e comprobación no `router.beforeEach` que xa temos
       (sen sesión → Acceso; rol sen permiso → Inicio).
6. [x] **Menú** (10/12/2026; ao pechar sesión tamén se baleiran o paciente e o doctor seleccionados): ligazóns de Pacientes, Doctores, Citas e Axenda visibles só para os roles con permiso.
7. [x] **Páxinas** (10/12/2026): Pacientes de lectura para o paciente; "Os meus datos" para o doctor; Citas do doctor
       (doutor fixo, campos bloqueados, columna Paciente, sen "Mostrar todas" nin Eliminar).
8. [x] **Probar cada rol** (10/12/2026, no navegador co backend novo: sen sesión, admin, paciente e doctor; README con táboa de roles) cos usuarios de proba (admin, Doctor Paciente por DNI e por correo) e actualizar README e CLAUDE.md.

### Ter en conta
- O admin segue sendo **admin** aínda que entre co DNI 99999999R (que tamén é a ficha de paciente de Greg Horvath).
  O login do profe non ten esta excepción: se algún día se usa o seu `usuarios.rutas.js`, hai que engadila.
- Sen o token nas peticións (paso 2), as rutas protexidas responden sempre 401: os pasos 1-3 van xuntos.
- O que se oculta no menú ou nas páxinas só mellora a navegación; a protección de verdade é a da API (pasos 1-3).

