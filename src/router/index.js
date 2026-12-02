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
    {path: '/tarifas', name: 'TariFas', component: TariFas},
    {path: '/politica-privacidad', name: 'PoliticaPrivacidad', component: PoliticaPrivacidad},
    {path: '/xestion-pacientes', name: 'XestionPaciente', component: XestionPaciente},
    {path: '/xestion-doctores', name: 'XestionDoctores', component: XestionDoctores},
    {path: '/xestion-citas', name: 'XestionCitas', component: XestionCitas},
    {path: '/axenda', name: 'AxendaDia', component: AxendaDia},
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
router.beforeEach(() => {
    const authStore = useauthStore();
    if (authStore.comprobarCaducidade()) {
        alertaInfo("A túa sesión caducou. Volve iniciar sesión.", "Sesión caducada");
    }
});

export default router