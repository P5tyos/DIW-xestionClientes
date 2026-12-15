import axios from "axios";
import { configAutenticacion } from "./autenticacion.js"; // token da sesión nas peticións

const API_URL = "http://localhost:3000/api";

// Obter todas as citas
export async function getCitas() {
    const res = await axios.get(`${API_URL}/citas`, configAutenticacion());
    return res.data;
}

// As citas da persoa con sesión como paciente (Área persoal; tamén para un doctor): GET /api/citas/me
export async function getMisCitas() {
    const res = await axios.get(`${API_URL}/citas/me`, configAutenticacion());
    return res.data;
}

// Gardar unha cita nova
export async function saveCita(cita) {
    const res = await axios.post(`${API_URL}/citas`, cita, configAutenticacion());
    return res.data;
}

// Modificar unha cita (polo seu _id)
export async function modifyCita(id, cita) {
    const res = await axios.put(`${API_URL}/citas/${id}`, cita, configAutenticacion());
    return res.data;
}

// Eliminar unha cita (polo seu _id)
export async function deleteCita(id) {
    const res = await axios.delete(`${API_URL}/citas/${id}`, configAutenticacion());
    return res.data;
}
