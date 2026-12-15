import { createRouter, createWebHistory } from "vue-router"

import IniCio from '../components/IniCio.vue'
import XestionPaciente from '../components/XestionPaciente.vue'
import SobreNos from '../components/SobreNos.vue'
import AvisoLegal from '../components/AvisoLegal.vue'
import NotFound from '../components/NotFound.vue'
import PoliticaPrivacidad from "../components/PoliticaPrivacidad.vue"
import XestionDoctores from "../components/XestionDoctores.vue"
import XestionCitas from "../components/XestionCitas.vue"
import ServiciosMedicos from "../components/ServiciosMedicos.vue"
import TariFas from "../components/TariFas.vue"
import AxendaDia from "../components/AxendaDia.vue"
import AreaPersoal from "../components/AreaPersoal.vue"
import VistaAcceso from "../components/VistaAcceso.vue"
import VistaRexistro from "../components/VistaRexistro.vue"
import { useauthStore } from "../store/authStore.js"
import { alertaInfo } from "../utils/alertas.js"
import MaquetaVidro from "../components/MaquetaVidro.vue"


const routes = [
    {path: '/', name: 'IniCio', component: IniCio},
    {path: '/sobrenos', name: 'SobreNos', component: SobreNos},
    {path: '/avisolegal', name: 'AvisoLegal', component: AvisoLegal},
    {path: '/servicios-medicos', name: 'ServiciosMedicos', component: ServiciosMedicos}, //step 2 add it to the path. next inster into navBar
    // meta.sesion: precisa sesión iniciada, con calquera rol (as tarifas non son públicas)
    {path: '/tarifas', name: 'TariFas', component: TariFas, meta: { sesion: true }},
    {path: '/politica-privacidad', name: 'PoliticaPrivacidad', component: PoliticaPrivacidad},
    // páxinas de xestión: meta.roles = roles que poden entrar (plan de roles, paso 5). O menú usa a mesma lista
    // Área persoal: os datos propios de quen ten sesión (de doctor e/ou de paciente) e as súas citas como paciente.
    // Doctores só o admin; o doctor ve a súa ficha na Área persoal, e as súas citas de traballo en Citas e Axenda
    {path: '/area-persoal', name: 'AreaPersoal', component: AreaPersoal, meta: { roles: ['paciente', 'doctor', 'admin'] }},
    {path: '/xestion-pacientes', name: 'XestionPaciente', component: XestionPaciente, meta: { roles: ['admin'] }},
    {path: '/xestion-doctores', name: 'XestionDoctores', component: XestionDoctores, meta: { roles: ['admin'] }},
    {path: '/xestion-citas', name: 'XestionCitas', component: XestionCitas, meta: { roles: ['admin', 'doctor'] }},
    {path: '/axenda', name: 'AxendaDia', component: AxendaDia, meta: { roles: ['admin', 'doctor', 'paciente'] }},
    {path: '/acceso', name: 'VistaAcceso', component: VistaAcceso},
    {path: '/rexistro', name: 'VistaRexistro', component: VistaRexistro},
    {path: '/maqueta', name: 'MaquetaVidro', component: MaquetaVidro}, // proba do estilo vidro líquido (sen ligazón no menú)
    {path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound}
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// en cada cambio de páxina: se o token caducou mentres a app estaba aberta, pechamos a sesión e avisamos
// (se non, o menú seguiría mostrando "Saír" ata o seguinte F5). Non protexe páxinas: todas seguen abertas
// e (paso 5) as páxinas con meta.roles: sen sesión → Acceso; cun rol sen permiso → Inicio.
// Isto só mellora a navegación: a protección de verdade está na API (middleware autenticar / permitirRoles)
router.beforeEach((to) => {
    const authStore = useauthStore();
    if (authStore.comprobarCaducidade()) {
        alertaInfo("A túa sesión caducou. Volve iniciar sesión.", "Sesión caducada");
    }
    if (to.meta.sesion && !authStore.estaAutenticado) return { name: 'VistaAcceso' }; // páxina só con sesión
    if (!to.meta.roles) return true; // páxina pública
    if (!authStore.estaAutenticado) return { name: 'VistaAcceso' };
    if (!to.meta.roles.includes(authStore.rol)) return { name: 'IniCio' };
    return true;
});

export default router