import axios from "axios"
import { configAutenticacion } from "./autenticacion.js"; // token da sesión nas peticións

const API_URL = "http://localhost:3000/api"

//guardar paciente
export async function savePaciente(paciente){
    const res = await axios.post(`${API_URL}/pacientes`, paciente, configAutenticacion());
    return res.data;
    }

//cargar pacientes    
export async function getPacientes() {
    const res = await axios.get(`${API_URL}/pacientes`, configAutenticacion());
    res.data.sort((a,b)=>
        a.apelpac.localeCompare(b.apelpac, "es", {sensitivity: "base"}));
    return res.data;
}

//eliminar paciente
export async function deletePaciente(dni) {
    const res = await axios.delete(`${API_URL}/pacientes/${dni}`, configAutenticacion());
    return res.data;
}

//modificar pacientes    
export async function modifyPaciente(dni, paciente) {
    const res = await axios.put(`${API_URL}/pacientes/${dni}`, paciente, configAutenticacion());
    return res.data;
}

//Obtener un paciente por DNI
export async function getPacienteByDni(dni) {
    const res = await axios.get(`${API_URL}/pacientes/${dni}`, configAutenticacion());
    return res.data;
}

// a ficha do paciente que iniciou sesión (rol paciente): GET /api/pacientes/me
export async function getMiPaciente() {
    const res = await axios.get(`${API_URL}/pacientes/me`, configAutenticacion());
    return res.data;
}
