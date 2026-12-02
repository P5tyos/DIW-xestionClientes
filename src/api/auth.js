import axios from "axios";

const API_URL = "http://localhost:3000/api/auth";

export async function registroUsuario(dniusu, mailusu, passusu) {
    try {
        const response = await axios.post(`${API_URL}/registrar`, {dniusu, mailusu, passusu });
        return response.data;
    } catch (error) {
        console.error("Error al registrar el usuario:", error);
        throw error;
    }
}

    //function para logearse.
export async function loginUsuario({usuario, password}) {
    try {
        const response = await axios.post(`${API_URL}/login`, {
            usuario, 
            password,
        });
        console.log("Usuario logeado", response.data.dniusu); //here
        return response.data;
    } catch (error) {
        console.error("Error al inicial sessión:", error);
        throw error;
    }
    
}