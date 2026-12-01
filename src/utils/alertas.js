
// GUARDAR EN CARPETA src/utils/alertas.js

import SwalBase from 'sweetalert2'

// Estilo vidro líquido para todas as alertas (configuración común: Swal.mixin).
// - buttonsStyling: false → Swal non pinta os botóns: levan as nosas clases (xel verde, vidro crema, xel vermello),
//   coas mesmas clases ca BotonAccion (escritas enteiras para que Tailwind as atope)
// - o panel é unha píldora crema que desenfoca o que ten detrás (backdrop-blur). Swal mete o seu CSS ao cargar e ese CSS gaña ás nosas clases,
//   por iso as do panel e dos textos levan "!" (importante)
// - iconColor: as iconas coas cores da paleta (por defecto Swal usa azul, laranxa, verde claro…)
const botonAlerta =
  'inline-flex h-11 items-center justify-center gap-2 px-5 text-base font-semibold md:h-10 md:w-27 ' +
  'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-foco'

const Swal = SwalBase.mixin({
    buttonsStyling: false,
    iconColor: 'var(--color-acento)',
    customClass: {
        popup: 'pilula! text-texto! backdrop-blur-md!',
        title: 'text-titulo!',
        actions: 'gap-3',
        confirmButton: `${botonAlerta} gel-acento`,
        cancelButton: `${botonAlerta} vidro-boton text-acento`
    }
})

// Alerta de éxito
export const alertaExito = (mensaje, titulo = 'Correcto') => {
    return Swal.fire({
        icon: 'success',
        title: titulo,
        text: mensaje,
        confirmButtonText: 'Aceptar'
    })
}

// Alerta de error
export const alertaError = (mensaje, titulo = 'Erro') => {
    return Swal.fire({
        icon: 'error',
        iconColor: 'var(--color-perigo)',
        title: titulo,
        text: mensaje,
        confirmButtonText: 'Aceptar'
    })
}

// Alerta informativa
export const alertaInfo = (mensaje, titulo = 'Información') => {
    return Swal.fire({
        icon: 'info',
        title: titulo,
        text: mensaje,
        confirmButtonText: 'Aceptar'
    })
}

// Confirmación de una acción
export const alertaConfirmacion = (mensaje, titulo = 'Atención!') => {
    return Swal.fire({
        icon: 'question',
        title: titulo,
        text: mensaje,
        showCancelButton: true,
        confirmButtonText: 'Aceptar',
        cancelButtonText: 'Cancelar',
        reverseButtons: false
    })
}


// Confirmación dun borrado (acción que non se pode desfacer): máis difícil de aceptar "por costume"
// - o botón principal di "Eliminar" e vai en vermello (non un "Aceptar" xenérico)
// - Cancelar vén seleccionado: Enter ou un clic rápido sen ler cancelan en vez de borrar
export const alertaEliminar = (mensaje, titulo = 'Eliminar?') => {
    return Swal.fire({
        icon: 'warning',
        title: titulo,
        text: mensaje,
        showCancelButton: true,
        iconColor: 'var(--color-perigo)',
        confirmButtonText: 'Eliminar',
        // botón Eliminar en xel vermello (o resto das clases vén do mixin de arriba)
        customClass: {
            popup: 'pilula! text-texto! backdrop-blur-md!',
            title: 'text-titulo!',
            actions: 'gap-3',
            confirmButton: `${botonAlerta} gel-perigo`,
            cancelButton: `${botonAlerta} vidro-boton text-acento`
        },
        cancelButtonText: 'Cancelar',
        reverseButtons: true,
        focusCancel: true
    })
}
