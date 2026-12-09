# Pendente segundo REQUISITOS_PROYECTO.md (documento oficial do profesor, versión do 03/12/2026)

Revisado contra a app o 09/12/2026. O documento oficial manda sobre as decisións anteriores.

## Feito (09/12/2026)
- [x] REQ-001: ligazóns a **Política de privacidade** e **Rexistro** no pé (Rexistro só sen sesión iniciada)
- [x] REQ-013: a **data de nacemento** é obrigatoria no formulario de pacientes (o modelo non cambia)
- [x] REQ-023: estado **Confirmada** nas citas
- [x] REQ-026: citas ordenadas **da máis recente á máis antiga** por defecto ("Ordenar por data" marcado)

## Rexistro e roles (tocan o modelo Usuario)
- [ ] REQ-009: DNI **e correo** únicos entre as contas (agora só se mira o DNI); índices `unique` no modelo Usuario
      (o índice só se crea se non hai duplicados na BD)
- [ ] REQ-010: se non é doctor nin paciente → gardar o usuario con **rol baleiro** (agora dá erro 403); engadir `""` ao `enum`
- [ ] REQ-011 / SC-003: o rol da sesión depende de **con que se entra**: DNI de paciente → `paciente`, correo de doctor → `doctor`
      (agora usa o rol gardado). Unha persoa doctor e paciente entra cos dous roles segundo o identificador

## Citas
- [ ] REQ-027: **eliminar** citas desde a páxina (a ruta `DELETE /api/citas/:id` xa existe; falta o botón)
- [ ] REQ-023: o documento non inclúe o estado **Borrada** → decidir se se quita cando se poida eliminar

## Contido e datos
- [ ] REQ-004: Servicios médicos debe mostrar as **6 especialidades** (Oftalmoloxía, Pediatría, Cardioloxía, Dermatoloxía,
      Traumatoloxía, Neuroloxía); agora mostra outros servizos
- [ ] REQ-005: **Aviso Legal** está baleiro (só o título)
- [ ] REQ-018: o **correo do doctor** debería ser obrigatorio (sen correo un doctor non se pode rexistrar)

## Preguntar ao profe
- [ ] Sección 6: os extras que non están na liña base (Tarifas, Axenda, deseño de vidro, saúdo con chispas, `/maqueta`) necesitan a súa aprobación

## Lembrar
- `.env` non vai en Git: en cada ordenador fai falta `JWT_SECRET=...`
