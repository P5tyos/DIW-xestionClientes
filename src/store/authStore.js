import { defineStore } from "pinia";

// Clave utilizada para guardar y recuperar los datos de sesión en localStorage.
const STORAGE_KEY = "auth_sanidad";

// true se o token xa caducou (ou non se pode ler). Un token JWT ten tres partes separadas por puntos;
// a do medio é un JSON en base64url co campo "exp": a data de caducidade en segundos desde 1970
// (o servidor pona en 8 h ao iniciar sesión). Só se le: a firma compróbaa o servidor, non o navegador
export function tokenCaducado(token) {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"); // base64url → base64
    const { exp } = JSON.parse(atob(base64));
    return !exp || exp * 1000 <= Date.now(); // Date.now() vai en milisegundos
  } catch {
    return true; // token roto ou estraño: mellor tratalo como caducado
  }
}

// Función que carga los datos de la sesión almacenados en el navegador.
function cargarSesion() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const sesion = JSON.parse(raw) ?? {}             /* raw ? JSON.parse(raw) : {};*/
    // sesión caducada (ex.: volves ao día seguinte): empezamos sen sesión e borramos a gardada
    if (sesion.token && tokenCaducado(sesion.token)) {
      localStorage.removeItem(STORAGE_KEY);
      return {};
    }
    return sesion;
  } catch {
    // Si ocurre algún error al recuperar los datos, devuelve un objeto vacío.
    return {};
  }
}

// Creamos el almacén de autenticación con Pinia para gestionar la sesión del usuario.
export const useauthStore = defineStore("auth", {

  // Estado inicial: recupera los datos de la sesión guardados anteriormente.
  state: () => {
    const sesion = cargarSesion();
    return {
      dniusu: sesion.dniusu || null,
      mailusu: sesion.mailusu || null,
      rol: sesion.rol || null,
      token: sesion.token || null,
      nome: sesion.nome || "", // nome para o saúdo (o backend búscao no login)
      // true xusto despois de iniciar sesión: Inicio mostra o saúdo unha vez e pono a false.
      // Non se garda no localStorage, así despois de F5 xa non sae
      saudoPendente: false,
    };
  },

  // Getters que permiten consultar el estado de autenticación y el rol del usuario.
  getters: {
    estaAutenticado: (state) => Boolean(state.token),
    esAdmin: (state) => state.rol === "admin",
    esDoctor: (state) => state.rol === "doctor",
    esPaciente: (state) => state.rol === "paciente",
  },

  // Acciones para modificar los datos de autenticación.
  actions: {

    // Guarda los datos del usuario en el estado de Pinia y en localStorage.
    setAuthData({ dniusu, mailusu, rol, token, nome = "" }) {
      this.dniusu = dniusu;
      this.mailusu = mailusu;
      this.rol = rol;
      this.token = token;
      this.nome = nome;
      this.saudoPendente = true;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ dniusu, mailusu, rol, token, nome })
      );
    },

    // mira se o token caducou mentres a app estaba aberta e, se é así, pecha a sesión.
    // Devolve true se a pechou (o router úsao en cada cambio de páxina para avisar)
    comprobarCaducidade() {
      if (this.token && tokenCaducado(this.token)) {
        this.logout();
        return true;
      }
      return false;
    },

    // Cierra la sesión eliminando los datos del usuario del estado y del navegador.
    logout() {
      this.dniusu = null;
      this.mailusu = null;
      this.rol = null;
      this.token = null;
      this.nome = "";
      this.saudoPendente = false;

      localStorage.removeItem(STORAGE_KEY);
    },
  },
});