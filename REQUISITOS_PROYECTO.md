# Requisitos del proyecto Sanidad Teis

> **Versión de referencia:** 3 de diciembre de 2026  
> **Estado:** línea base funcional observada en el código  
> **Propósito:** delimitar qué funcionalidades debe conservar, completar y probar el alumnado. No es una propuesta para añadir funcionalidades nuevas.

## 1. Alcance de referencia

El proyecto es una aplicación didáctica para presentar los servicios de Sanidad Teis y gestionar pacientes, doctores y citas. La línea base se ha obtenido mediante inspección estática de las vistas, rutas, modelos y servicios del cliente y del servidor. No se han considerado `node_modules/` ni `dist/` como funcionalidades del producto. El README actual es únicamente el texto inicial de la plantilla.

**Inventario funcional:** se identifican seis áreas dentro del alcance:

1. Navegación común y páginas públicas.
2. Registro, inicio y cierre de sesión.
3. Gestión de pacientes.
4. Gestión de doctores.
5. Gestión de citas.
6. Datos compartidos para formularios (especialidades, provincias y municipios).

**Cobertura del inventario:** 6 áreas funcionales descubiertas; 6 incluidas en esta línea base.

Este documento describe los resultados y comportamientos esperados, no obliga a reorganizar el proyecto ni a sustituir las tecnologías o interfaces existentes. Cualquier ampliación fuera del alcance requiere aprobación del docente.

## 2. Roles y conceptos del sistema

- **Administrador:** cuenta inicial del sistema, con rol `admin`.
- **Doctor:** sesión iniciada mediante el correo que coincide con un doctor registrado.
- **Paciente:** sesión iniciada mediante el DNI/NIE que coincide con un paciente registrado.
- **Usuario sin clasificación:** registro cuyos datos no coinciden con doctor ni paciente; su rol queda vacío.

Una persona registrada como doctor y paciente puede acceder con ambos identificadores: el DNI/NIE activa el rol de paciente y el correo activa el rol de doctor, siempre que cada uno coincida con su registro correspondiente.

La aplicación tiene pantallas de gestión accesibles desde la navegación. Aunque el inicio de sesión identifica un rol, **la línea base no aplica permisos por rol ni restringe las rutas o las operaciones del servidor según ese rol**. No debe suponerse que las pantallas de gestión sean privadas.

## 3. Escenarios de usuario y pruebas de aceptación

### Escenario 1 — Consultar la información pública (Prioridad P1)

Como visitante, quiero navegar por la información del centro para conocer sus servicios y acceder a las distintas secciones.

**Prueba independiente:** abrir las páginas públicas desde la navegación y comprobar su contenido y enlaces.

1. Dada la página de inicio, cuando el visitante abre Servicios Médicos, entonces ve las tarjetas de especialidades disponibles.
2. Dada una ruta existente, cuando el visitante la selecciona desde el menú o el pie, entonces se muestra la página correspondiente.
3. Dada una URL no reconocida, cuando se visita, entonces se muestra la página de no encontrado.
4. Dado un dispositivo estrecho, cuando se abre el menú, entonces se puede desplegar, navegar y cerrarlo al elegir una sección.

### Escenario 2 — Crear una cuenta e iniciar sesión (Prioridad P1)

Como usuario registrado como paciente o doctor, quiero crear una cuenta y acceder con mi DNI/NIE o correo.

**Prueba independiente:** registrar casos de doctor, paciente y usuario no clasificado; después iniciar y cerrar sesión.

1. Dado un formulario de registro incompleto, cuando falta DNI/NIE o correo, entonces no se crea la cuenta y se indica el error.
2. Dado un DNI/NIE no válido, un correo no válido, contraseñas distintas o una contraseña menor de seis caracteres, cuando se intenta registrar, entonces se rechaza el envío.
3. Dado un correo que pertenece a un doctor, cuando se registra con DNI/NIE válido, entonces se guarda el usuario con rol `doctor`, tanto si ese DNI/NIE pertenece a un paciente como si no.
4. Dado un correo que no pertenece a un doctor y un DNI/NIE registrado como paciente, cuando se registra, entonces el rol es `paciente`.
5. Dado un correo que no pertenece a un doctor y un DNI/NIE que no pertenece a un paciente, cuando se registra, entonces el usuario se guarda con rol vacío.
6. Dado un correo ya utilizado por otro usuario, cuando se intenta registrar, entonces se informa del conflicto y no se duplica la cuenta.
7. Dado un DNI/NIE ya asociado a una cuenta, cuando se intenta registrar otra cuenta con ese DNI/NIE y un correo diferente, entonces se informa del conflicto y no se crea otra cuenta.
8. Dado un correo o DNI/NIE ya asociado a una cuenta, cuando se intenta acceder con esas credenciales, entonces se identifica una única cuenta.
9. Dada una persona cuyo correo está registrado como doctor y cuyo DNI/NIE está registrado como paciente, cuando accede por correo recibe rol `doctor` y cuando accede por DNI/NIE recibe rol `paciente`.
10. Dadas credenciales incorrectas, cuando se intenta iniciar sesión, entonces se muestra un error y no se inicia sesión.
11. Dada una sesión iniciada, cuando se selecciona cerrar sesión, entonces se elimina la sesión local.

### Escenario 3 — Gestionar pacientes (Prioridad P1)

Como operador de la aplicación, quiero consultar y mantener el registro de pacientes.

**Prueba independiente:** crear un paciente, localizarlo, editarlo, exportar el listado y eliminarlo.

1. Dado un paciente nuevo, cuando se guarda con los campos obligatorios y acepta la política de privacidad, entonces el registro aparece en el listado.
2. Dado un DNI/NIE inválido, un correo inválido o un móvil inválido, cuando se introduce en el formulario, entonces se señala o rechaza el dato.
3. Dada una provincia seleccionada, cuando se cargan los municipios, entonces se ofrecen los municipios de esa provincia.
4. Dado un DNI/NIE existente, cuando se busca, entonces se cargan los datos del paciente encontrado para consultarlos o editarlos.
5. Dado un paciente existente, cuando se modifican sus datos o se confirma su eliminación, entonces el listado refleja el resultado.
6. Dado un listado de pacientes, cuando se solicita la exportación, entonces se genera un PDF con los datos del listado.

### Escenario 4 — Gestionar doctores (Prioridad P1)

Como operador de la aplicación, quiero mantener el listado de doctores y localizarlos por especialidad.

**Prueba independiente:** crear un doctor, filtrar por especialidad, editar, exportar y eliminar.

1. Dado un doctor con nombre, apellidos, colegiación, móvil, correo y especialidad, cuando se guarda, entonces aparece en el listado.
2. Dada una especialidad, cuando se filtra el listado, entonces se muestran los doctores de esa especialidad; al limpiar el filtro se recupera el listado completo.
3. Dado un doctor existente, cuando se modifica o elimina, entonces el resultado aparece en el listado actualizado.
4. Dado un doctor seleccionado, cuando se accede a la gestión de citas, entonces sus datos identificativos pueden utilizarse para asociar la cita.
5. Dado un listado de doctores, cuando se solicita la exportación, entonces se genera un PDF con los datos del listado.

### Escenario 5 — Gestionar citas (Prioridad P1)

Como operador de la aplicación, quiero registrar, consultar y mantener citas asociadas a un paciente y un doctor.

**Prueba independiente:** crear una cita usando selecciones existentes, verla en el listado, modificarla, imprimirla y eliminarla.

1. Dada una cita nueva, cuando se indica paciente, doctor, fecha, hora, motivo, estado y tarifa, entonces se puede guardar.
2. Dada una cita, cuando se añaden diagnóstico o tratamiento, entonces esos datos se conservan al consultar la cita.
3. Dado un paciente o doctor seleccionado, cuando no se solicita listar todas, entonces el listado se filtra por las selecciones disponibles.
4. Dado el control «Listar Citas», cuando se activa, entonces se muestran todas las citas.
5. Dada una lista de citas, cuando se consulta, entonces se ordena de la más reciente a la más antigua.
6. Dada una cita existente, cuando se modifica o elimina, entonces el listado refleja el cambio.
7. Dada una cita seleccionada, cuando se solicita su impresión, entonces se genera un PDF con sus datos principales.

## 4. Requisitos funcionales

### Navegación y contenido público

- **REQ-001**: La aplicación DEBE ofrecer navegación a Inicio, Servicios Médicos, Pacientes, Doctores, Citas, Acerca de, Aviso Legal, Política de Privacidad, Acceso y Registro, según corresponda a cada menú.
- **REQ-002**: La navegación DEBE mostrar un menú adaptable a pantallas estrechas y permitir abrirlo y cerrarlo.
- **REQ-003**: La página de inicio DEBE presentar la bienvenida y el vídeo del centro.
- **REQ-004**: Servicios Médicos DEBE mostrar las seis especialidades actualmente presentadas: Oftalmología, Pediatría, Cardiología, Dermatología, Traumatología y Neurología.
- **REQ-005**: Acerca de, Aviso Legal y Política de Privacidad DEBEN mostrar sus contenidos informativos actuales. Estos textos son contenido de demostración y no deben presentarse como asesoramiento legal.
- **REQ-006**: Las rutas desconocidas DEBEN mostrar una página de error 404.

### Cuentas y sesión

- **REQ-007**: El registro DEBE exigir DNI/NIE, correo electrónico, contraseña y repetición de contraseña.
- **REQ-008**: El registro DEBE validar el formato del DNI/NIE y del correo, exigir una contraseña de seis caracteres como mínimo y comprobar que las dos contraseñas coinciden.
- **REQ-009**: El registro DEBE exigir que el DNI/NIE y el correo sean únicos entre las cuentas de usuario, sin permitir reutilizar ninguno de los dos identificadores.
- **REQ-010**: El rol DEBE asignarse con esta prioridad: correo de doctor → `doctor`; en caso contrario, DNI/NIE de paciente → `paciente`; si no coincide ninguno → vacío.
- **REQ-011**: El acceso DEBE aceptar DNI/NIE o correo junto con la contraseña. Si el usuario accede por DNI/NIE registrado como paciente, la sesión DEBE tener rol `paciente`; si accede por correo registrado como doctor, la sesión DEBE tener rol `doctor`. Como ambos identificadores son únicos, cada acceso DEBE corresponder a una sola cuenta.
- **REQ-012**: Una sesión iniciada DEBE conservar los datos de identificación y rol mientras el token esté vigente, y la acción de salida DEBE eliminar la sesión guardada en el navegador.

### Pacientes

- **REQ-013**: El sistema DEBE permitir registrar pacientes con DNI/NIE, nombre, apellidos, fecha de nacimiento, móvil y aceptación de privacidad; correo, dirección, provincia y municipio son datos opcionales.
- **REQ-014**: El sistema DEBE validar el DNI/NIE, el correo cuando se haya introducido y el móvil de nueve dígitos que comienza por 6 o 7.
- **REQ-015**: El sistema DEBE permitir listar pacientes, buscar por DNI/NIE, cargar un registro para editarlo y eliminarlo con confirmación.
- **REQ-016**: Al seleccionar una provincia, el formulario DEBE ofrecer los municipios correspondientes.
- **REQ-017**: El sistema DEBE permitir exportar el listado actual de pacientes a PDF.

### Doctores

- **REQ-018**: El sistema DEBE permitir registrar doctores con nombre, apellidos, condición de colegiado, móvil, correo y especialidad.
- **REQ-019**: El sistema DEBE permitir listar, editar y eliminar doctores, y filtrar el listado por especialidad.
- **REQ-020**: El sistema DEBE permitir exportar el listado actual de doctores a PDF.
- **REQ-021**: El doctor seleccionado DEBE poder compartirse con el formulario de citas.

### Citas

- **REQ-022**: El sistema DEBE permitir registrar una cita asociada a un DNI/NIE de paciente y a un doctor, con fecha, hora, motivo, tarifa y estado.
- **REQ-023**: El estado de una cita DEBE admitir los valores Pendiente, Confirmada, Realizada y Cancelada.
- **REQ-024**: Diagnóstico y tratamiento DEBEN poder almacenarse como datos opcionales de una cita.
- **REQ-025**: El sistema DEBE permitir listar todas las citas o filtrar por el paciente o doctor seleccionados.
- **REQ-026**: Las citas DEBEN mostrarse ordenadas por fecha y hora descendentes.
- **REQ-027**: El sistema DEBE permitir editar y eliminar citas.
- **REQ-028**: El sistema DEBE permitir generar un PDF con los datos principales de la cita seleccionada.

### Datos de apoyo y estados

- **REQ-029**: Los formularios DEBEN utilizar los datos de especialidades y de provincias/municipios disponibles en el proyecto.
- **REQ-030**: Las operaciones de registro, acceso, guardado, modificación y eliminación DEBEN proporcionar al usuario una confirmación o un mensaje de error comprensible.

## 5. Estado actual observado

La tabla distingue la presencia de código de una validación de funcionamiento: se trata de una inspección estática, no de una prueba de aceptación contra un servidor y una base de datos activos.

| Área | Estado observado |
|---|---|
| Navegación y páginas públicas | Hay rutas y vistas para las secciones enumeradas; existe una vista para rutas desconocidas. |
| Registro, acceso y salida | Hay formularios, comprobaciones, persistencia de sesión y emisión de token. El esquema y la ruta de registro exigen DNI/NIE y correo únicos; la creación efectiva de los índices requiere que no haya duplicados previos en la base de datos. El enlace para recuperar la contraseña no tiene flujo funcional. |
| Roles y permisos | El servidor calcula el rol y lo incluye en el token. No se encontraron guardas de rutas ni autorización por rol en las operaciones de gestión. |
| Pacientes, doctores y citas | Hay formularios, listados y operaciones conectadas a la API; el código contempla crear, consultar, modificar y borrar. No se verificó su funcionamiento con datos reales. |
| Mensajes de error | Algunas vistas muestran errores y confirmaciones; en otras operaciones los errores solo se registran en consola. El requisito REQ-030 define el resultado esperado para el alumnado. |
| Pruebas automatizadas | No se encontró un comando de pruebas automatizadas en los scripts del proyecto. |
| Documentación de instalación | El README sigue siendo el texto de plantilla y no explica la puesta en marcha del proyecto. |

## 6. Fuera del alcance de esta entrega

No se ha encontrado una implementación funcional de los siguientes puntos. No forman parte de los requisitos de esta línea base, salvo que el docente los asigne expresamente:

- Recuperación o restablecimiento de contraseña; el enlace actual de «¿Olvidas tu contraseña?» es solo visual.
- Verificación del correo electrónico, recuperación por correo o autenticación multifactor.
- Restringir páginas u operaciones según rol, o crear reglas de autorización para la API.
- Reserva de citas por parte del público, calendario de disponibilidad o notificaciones de citas.
- Cobros, facturación, pagos o integración con sistemas sanitarios externos.
- Sustituir los textos informativos por asesoramiento legal real o certificar cumplimiento normativo.
- Rediseñar la aplicación, añadir nuevas secciones o cambiar sus entidades y contratos sin autorización.

**Límite para el alumnado:** trabajar sobre los flujos y criterios REQ-001 a REQ-030. Se pueden corregir defectos que impidan cumplirlos; cualquier característica adicional debe quedar fuera de la entrega hasta recibir aprobación del docente.

## 7. Criterios de éxito

- **SC-001**: Los cinco escenarios de usuario anteriores pueden demostrarse de principio a fin con los datos de prueba preparados antes de iniciar cada escenario, sin editar la base de datos durante el flujo.
- **SC-002**: Los cuatro resultados de asignación de rol (doctor con DNI de paciente, doctor sin DNI de paciente, paciente no doctor y no coincidente) producen exactamente el rol indicado en REQ-010.
- **SC-003**: Una persona cuyo DNI/NIE está registrado como paciente y cuyo correo está registrado como doctor recibe el rol `paciente` al iniciar sesión por DNI/NIE y el rol `doctor` al iniciar sesión por correo.
- **SC-004**: Los intentos de registrar una cuenta con un DNI/NIE o correo ya utilizados se rechazan con un mensaje comprensible y no crean una cuenta adicional.
- **SC-005**: Para pacientes, doctores y citas, una prueba de crear, consultar, modificar y eliminar confirma que la lista refleja cada operación.
- **SC-006**: Las rutas enumeradas en REQ-001 presentan su sección correspondiente, y una ruta no reconocida muestra el estado 404.
- **SC-007**: Los formularios rechazan los campos obligatorios vacíos y muestran un resultado entendible tanto al completarse como al fallar.
- **SC-008**: Los flujos principales de navegación, registro y gestión se pueden utilizar en una pantalla móvil y una de escritorio sin perder acceso a controles o información.

## 8. Entidades principales

- **Usuario**: identificadores DNI/NIE y correo, contraseña protegida, rol y sesión asociada.
- **Paciente**: identificación, nombre, apellidos, datos de contacto y domicilio, fecha de nacimiento y aceptación de privacidad.
- **Doctor**: nombre, apellidos, colegiación, contacto y especialidad.
- **Cita**: paciente, doctor, fecha, hora, motivo, estado, tarifa, diagnóstico y tratamiento.
- **Datos de referencia**: especialidades, provincias y municipios usados por los formularios.

## 9. Supuestos de esta línea base

- El comportamiento se ha deducido del código existente; no se ha verificado contra una instancia activa de MongoDB ni con pruebas de usuario.
- En el registro, el correo identifica al doctor y el DNI/NIE identifica al paciente; si ambos criterios se cumplen prevalece el rol `doctor`.
- En el acceso, el rol incluido en la sesión se determina por el identificador usado y su coincidencia en la colección de doctores o pacientes; por eso una misma cuenta puede iniciar sesión con roles distintos.
- Cada cuenta debe tener un DNI/NIE y un correo distintos de los asociados a las demás cuentas. Una persona puede estar registrada como paciente y doctor en sus colecciones correspondientes y acceder con el identificador que determina el rol de sesión.
- El DNI/NIE y el correo son obligatorios en el formulario de registro actual.
- Los estados y datos visibles en los formularios definen el alcance funcional aunque la aplicación no tenga documentación de usuario actualizada.
- La lista de especialidades y la lista de provincias/municipios son datos de apoyo, no catálogos editables desde la interfaz.
