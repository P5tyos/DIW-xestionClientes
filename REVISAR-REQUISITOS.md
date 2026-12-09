# Pendente segundo REQUISITOS_PROYECTO.md (documento oficial do profesor, versión do 03/12/2026)

Revisado contra a app o 09/12/2026. O documento oficial manda sobre as decisións anteriores.

## Feito (09/12/2026)
- [x] REQ-001: ligazóns a **Política de privacidade** e **Rexistro** no pé (Rexistro só sen sesión iniciada)
- [x] REQ-013: a **data de nacemento** é obrigatoria no formulario de pacientes (o modelo non cambia)
- [x] REQ-023: estado **Confirmada** nas citas
- [x] REQ-026: citas ordenadas **da máis recente á máis antiga** por defecto ("Ordenar por data" marcado)

## Rexistro e roles (feito o 09/12/2026, probado: SC-002, SC-003, SC-004)
- [x] REQ-009: DNI **e correo** únicos (a ruta responde 409 dicindo cal; índices `unique` no modelo Usuario)
- [x] REQ-010: quen non é doctor nin paciente gárdase co **rol baleiro** (`""` no `enum`; `rol` xa non é `required`)
- [x] REQ-011 / SC-003: o rol da sesión depende de **con que se entra** (DNI de paciente → paciente, correo de doctor → doctor);
      o admin segue sendo admin
- Na BD do profe: os índices `unique` só se crean se non hai contas co DNI ou o correo repetidos

## Citas
- [x] REQ-027: **eliminar** citas desde a páxina (🗑️ en cada fila e "Eliminar" no formulario, con confirmación) — 09/12/2026
- O estado **Borrada** queda (é un extra noso: os extras non se quitan)
- [ ] **Máis adiante:** o borrado de citas só para o **admin** (🗑️ e "Eliminar" visibles só con `authStore.esAdmin`).
      O profe dixo ata agora que unha cita non se borra porque é unha proba; o requisito REQ-027 di o contrario

## Contido e datos
- [x] REQ-004: bloque **Especialidades** en Servicios médicos (6 tarxetas con detalle; os servizos quedan) — 09/12/2026
- [ ] REQ-004: faltan as **6 fotos** das especialidades en `public/img/especialidades/` (mentres, vese a icona); anotar os créditos
- [x] REQ-005: **Aviso Legal** con texto de demostración (datos ficticios e aviso "Importante") — 09/12/2026
- [x] REQ-018: o **correo do doctor** é obrigatorio no formulario (o modelo non cambia) — 09/12/2026

## Preguntar ao profe
- [ ] Sección 6: os extras que non están na liña base (Tarifas, Axenda, deseño de vidro, saúdo con chispas, `/maqueta`) necesitan a súa aprobación

## Lembrar
- `.env` non vai en Git: en cada ordenador fai falta `JWT_SECRET=...`
