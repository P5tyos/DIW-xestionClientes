# Sanidad Teis

Aplicación didáctica (módulo DIW) para un centro de salud: información pública del centro y gestión de pacientes,
doctores y citas, con registro e inicio de sesión. Frontend en **Vue 3 + Vite + Tailwind CSS 4**; backend en
**Express + Mongoose** (MongoDB) en el mismo proyecto. Requisitos: [REQUISITOS_PROYECTO.md](REQUISITOS_PROYECTO.md).

## Puesta en marcha

Hace falta **Node.js 20.19 o superior** (o 22.12+) y **MongoDB** (por ejemplo con `docker compose up -d`, ver `docker-compose.yml`).

1. Instalar las dependencias: `npm install`
2. Crear un fichero **`.env`** en la raíz (no está en Git):
   ```
   MONGO_URI=mongodb://usuario:contraseña@localhost:27017/bbdd?authSource=admin
   JWT_SECRET=una_clave_secreta_larga
   ```
   Sin `JWT_SECRET` el inicio de sesión falla (error 500).
3. Arrancar frontend y backend a la vez: `npm start` → aplicación en http://localhost:5173 (API en http://localhost:3000).

Al arrancar por primera vez, el servidor crea el usuario administrador si no existe.

### Primera vez con una base de datos ya existente

- Los modelos `Doctor` y `Paciente` tienen un campo `rol` con valor por defecto, que solo se aplica a los registros nuevos.
  Para los que ya existían (una sola vez, en `mongosh`):
  ```js
  db.doctores.updateMany({ rol: { $exists: false } }, { $set: { rol: "doctor" } })
  db.pacientes.updateMany({ rol: { $exists: false } }, { $set: { rol: "paciente" } })
  ```
- La aceptación de la política de privacidad pasó del paciente (`lopdpac`) a la cuenta de usuario (`lopdusu`).
  Para ordenar los datos antiguos (opcional, una sola vez):
  ```js
  db.pacientes.updateMany({ lopdpac: { $exists: true } }, { $unset: { lopdpac: "" } })
  db.usuarios.updateMany({ lopdusu: { $exists: false } }, { $set: { lopdusu: true } })
  ```
- El modelo `Usuario` exige DNI y correo **únicos**: MongoDB solo crea esos índices si la colección `usuarios`
  no tiene ya DNI o correos repetidos (la ruta de registro lo comprueba igualmente).

## Usuarios de prueba

| Usuario | Contraseña | Rol |
|---|---|---|
| `99999999R` o `admin@sanidadteis.com` | `admin123` | admin (se crea al arrancar) |
| `11223344B` (DNI) | `abc123` | paciente: "Doctor Paciente" entra como paciente con su DNI… |
| `doctor.paciente@sanidadteis.com` (correo) | `abc123` | …y como doctor con su correo (SC-003) |

"Doctor Paciente" solo existe en la base de datos de desarrollo: en otra base de datos hay que crear antes su ficha
de paciente (DNI `11223344B`) y de doctor (ese correo) y después registrar la cuenta.

## Roles y permisos

La API comprueba el token (`Authorization: Bearer …`) y el rol con el middleware `backend/middleware/autenticacion.js`;
el menú y el router solo ocultan lo que cada rol no puede usar.

| Rol | Puede ver y hacer |
|---|---|
| Sin sesión | Páginas públicas (Inicio, Servicios sin precios, Sobre nós, Aviso legal, Política) |
| Cualquier sesión (también sin clasificar) | Además, Tarifas y los precios "A partir de" en Servicios |
| Paciente (entra con su DNI) | **Área persoal**: sus datos y sus citas (con diagnóstico, tratamiento y tarifa), solo lectura; Agenda con sus citas |
| Doctor (entra con su correo) | "Área persoal" con sus datos de doctor y, si también es paciente (ficha con el DNI de su cuenta), sus datos y citas como paciente; sus citas de trabajo en Citas (solo diagnóstico, tratamiento y estado) y Agenda |
| Admin | Todo, incluido borrar citas y "Mostrar todas as citas", **excepto los datos clínicos** (diagnóstico y tratamiento) de los pacientes: la API no se los envía; también "Área persoal" con sus propios datos de paciente, si los tiene |

La sesión dura 8 horas como máximo (al caducar se cierra sola y vuelve a Acceso) y termina al cerrar la pestaña (`sessionStorage`).
Un doctor que también es paciente ve sus citas personales en "Área persoal" sin cerrar la sesión.

## Funcionalidades añadidas

Además de los requisitos REQ-001 a REQ-030, la aplicación incluye (aprobado por el docente):

- **Diseño "vidrio líquido"** con paleta verde y crema, guía de estilo propia ([GUIA-ESTILO.md](GUIA-ESTILO.md)) y una
  página oculta `/maqueta` que muestra todos los elementos.
- **Diseño adaptable** (móvil primero) y **accesibilidad**: contraste mínimo 4.5:1, foco visible, uso con teclado
  y respeto de "movimiento reducido".
- **Saludo animado** con el nombre del usuario en Inicio tras iniciar sesión.
- **Tarifas** de los servicios (solo con sesión iniciada) y **Agenda del día** (citas de un día, franja de 5 días y PDF;
  el paciente ve solo las suyas y se abre en su próxima cita).
- **Filtro instantáneo** en Pacientes y Doctores: el propio formulario filtra la lista mientras se escribe.
- **Área persoal** para cada rol: datos propios de doctor y/o de paciente y las citas como paciente, con cabecera fija,
  textos que se despliegan con un clic y ajuste suave del desplazamiento. Un doctor que también es paciente ve aquí
  sus citas personales sin cerrar la sesión.
- **Citas**:
  - siempre de la más reciente a la más antigua, con una línea **"Hoxe"** que separa las pendientes de las pasadas;
  - menú **Opcións**: todas las citas (admin), solo las de hoy, mostrar las borradas, imprimir el justificante al realizar;
  - filtro por fecha y hora desde el propio formulario y estado "Borrada";
  - **diagnóstico y tratamiento** en una fila de detalle que se abre al hacer clic en la cita (o con Intro desde el teclado);
  - **el doctor atiende al paciente**: al guardar una cita de hoy pasa sola a "Realizada" (la pregunta de confirmación
    lo dice) y el formulario queda libre para el siguiente paciente;
  - **justificante de asistencia** (botón 🖨 en las citas realizadas) en formato de ticket de 80 mm, sin datos de salud
    (ni doctor, ni especialidad, ni motivo);
  - el admin no ve los datos clínicos; al borrar una cita que los tiene, se le avisa;
  - aviso de cambios sin guardar.
- **Servicios médicos** con fotos, detalle de cada servicio (se abre y cierra suavemente) y precio "A partir de".
- Validación de formularios con mensajes de error y ejemplos válidos, y confirmación antes de borrar.
- Sesión: termina al cerrar la pestaña o a las 8 horas (se cierra sola y lleva a Acceso).
