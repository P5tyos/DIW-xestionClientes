import axios from "axios";

const API_URL = "http://localhost:300/api/auth";

export async function registroUsuario(dniusu, mailusu, passusu) {
    try {
        const response = await axios.post(`${API_URL}registro`, {dniusu, mailusu, passusu });
        return response.data;
    } catch (error) {
        console.error("Error al registrar el usuario:", error);
    }
}