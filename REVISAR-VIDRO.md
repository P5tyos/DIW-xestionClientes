# Liquid glass: things to check by hand

Notes for reviewing the glass style once the backend works again. Screenshots during the work could not click,
hover or load data, so these points were not seen. Tick each one when checked.

## Everywhere
- [ ] **Hover** on every button type (green gel, red gel, cream glass, icon buttons): headless Chrome has no mouse.
- [ ] **Pressed effect** (hold a button down): it moves 1–2 px towards its shadow, the shadow shrinks and the inside darkens.
- [ ] **Disabled buttons** look flat, grey, with a dashed border (Gardar on an empty form, PDF with no data).
- [ ] **Gardar tooltip** ("Para gardar falta…") with the mouse over a disabled Gardar: rounded corners, readable.
- [ ] **Keyboard focus:** press Tab through a page; the green outline must be visible on cream bars, pills and glass.
- [ ] **Sticky menu and footer** (desktop): scroll a long page; content under the bars must look blurred and tidy.
- [ ] **Phone menu ☰:** open and close it; the open menu must read well on the cream bar.
- [ ] **Real phone:** scrolling must stay smooth (glass blur is heavy for phones), and the background must stay fixed on iPhone.

## Pacientes / Doctores
- [ ] Table with data: the loaded row (green) and hover rows look right on the cream pill.
- [ ] Table rows are now lower (Accións cell has half padding); ✏️ and 🗑️ still easy to press on a phone.
- [ ] Error box (wrong DNI, phone, email): thin red border, rounded corners.

## Citas
- [ ] Table with data, with and without **Mostrar todas as citas** (DNI column appears).
- [ ] Heading "Citas de {name} ({DNI})": the name keeps its green highlight inside the cream pill.
- [ ] DNI paciente / ID doctor links look like the pill fields and open Pacientes / Doctores.
- [ ] Diagnóstico / Tratamiento textareas: rounded corners, sunken look, focus ring.
- [ ] Past date: the Data field turns red and the error box shows above Gardar.
- [ ] PDF button: disabled (dashed) while there are unsaved changes, normal after saving.

## Axenda
- [ ] The 5 day cards show the real counts; the chosen day has the thick green border.
- [ ] Day cards and ‹ › arrows react on hover and press.
- [ ] Table with data on the cream pill (the PDF was tested on 14/12/2026, as patient and as doctor).
- [ ] Phone: date field and PDF button (PDF moves under the date when there is no room).

## Tarifas
- [ ] Rows load; prices aligned right; the Servizo filter works and shows the focus ring.

## Servicios médicos
- [ ] Open a card: the **details panel** (cream pill) appears under its row, the open card gets the **green border**.
- [ ] "A partir de X €" shows (dark green now) when tarifas load and you are logged in; hidden for visitors and specialties.
- [ ] ✕ closes the panel and returns focus to the card.
- [ ] Hover lift and bigger shadow on the cards; entrance animation on arrival and when scrolling, **without flicker**.

## Inicio
- [ ] Quick-access buttons (Acceder, Ver más, Consultar): hover lift **and** pressed effect both work
      (they use the same CSS property, `translate`, so one may override the other).
- [ ] Video ⏸/▶ button still visible and usable.

## Acceso / Rexistro
- [ ] Rexistro with wrong data: the error box looks right inside the cream pill.
- [ ] 👁 show/hide button: pressed state.

## SweetAlert popups (step 5)
All five can be opened without the backend from the **Alertas** box on the hidden page `/maqueta`.
- [ ] Error popup (e.g. with the backend off): cream panel, green "Aceptar" gel, icon in the palette colours.
- [ ] Success, info and "Seguro…?" confirmation popups.
- [ ] Delete popup: red "Eliminar" gel, "Cancelar" focused (Enter cancels).

## Decisions still open
- [x] **NotFound:** new 404 image in the site's colours (14/12/2026).
- [x] **Aviso legal**: content written (09/12/2026).
- [ ] **Teacher:** approve the changes to `GUIA-ESTILO.md` (button shadows, pill shapes, cream colours, new radii).
- [ ] **Skill:** upload the updated `liquid-glass-ui` SKILL.md (pressed state, cream, light direction) in Claude settings,
      or the next sync may overwrite it.
