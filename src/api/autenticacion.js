import { useauthStore } from "../store/authStore.js";

// cabeceira co token da sesión para as rutas protexidas da API ("Authorization: Bearer <token>"),
// coma na solución do profesor (configAutenticacion). O backend compróbao co middleware "autenticar".
// Sen sesión devolve {} e a API responderá 401 nas rutas protexidas
export function configAutenticacion() {
    const token = useauthStore().token;
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}
