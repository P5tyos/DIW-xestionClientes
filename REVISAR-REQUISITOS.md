# Pendente segundo REQUISITOS_PROYECTO.md (revisado o 03/12/2026)

## Rexistro e roles
- [ ] REQ-009: comprobar tamén que o **correo** non estea xa usado (agora só se mira o DNI); índices `unique` no modelo Usuario
- [ ] REQ-010: se non é doctor nin paciente → gardar o usuario con **rol baleiro** (agora dá erro 403); engadir `""` ao `enum`
- [ ] REQ-011: rol segundo **con que se entra**: DNI de paciente → `paciente`, correo de doctor → `doctor` (agora usa o rol gardado)

## Citas
- [ ] REQ-023: engadir o estado **Confirmada**
- [ ] REQ-026: orde por defecto **da máis recente á máis antiga**
- [ ] REQ-027: eliminar cita de verdade? (agora só estado "borrada") → preguntar ao profe

## Navegación
- [ ] REQ-001: ligazón a **Rexistro** e a **Política de Privacidade** (menú ou pé)

## Preguntar ao profe
- [ ] REQ-004: as 6 especialidades (Oftalmoloxía, Pediatría, Cardioloxía, Dermatoloxía, Traumatoloxía, Neuroloxía) vs os nosos servizos

## Lembrar
- `.env` non vai en Git: en cada ordenador fai falta `JWT_SECRET=...`
