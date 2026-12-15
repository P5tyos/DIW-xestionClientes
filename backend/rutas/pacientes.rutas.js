import express from "express";
import Paciente from "../modelos/Paciente.js";
import Cita from "../modelos/Cita.js";
import { autenticar, permitirRoles } from "../middleware/autenticacion.js";
import { doctorDoToken } from "../middleware/doctorDoToken.js";

const router = express.Router();

// ---- rutas con permisos especiais: van ANTES do control xeral de admin (router.use, máis abaixo) ----
// e "/me" antes de "/:dni" (se non, "me" tomaríase coma un DNI)

// a ficha do paciente que iniciou sesión, polo DNI do seu token (só el ve a súa).
// Tamén para o doctor e o admin: a súa ficha como paciente (Área persoal), polo DNI da súa conta; 404 se non é paciente
router.get("/me", autenticar, permitirRoles("paciente", "doctor", "admin"), async (req, res) => {
    try {
        const paciente = await Paciente.findOne({ dnipac: req.usuario.dniusu });
        if (!paciente) {
            return res.status(404).json({ mensaje: "Ficha de paciente no encontrada" });
        }
        res.json(paciente);
    } catch (error) {
        console.error("ERROR AL OBTENER LA FICHA DEL PACIENTE", error);
        res.status(500).json({ mensaje: "Error al obtener la ficha del paciente" });
    }
});

// un paciente polo DNI: o admin calquera; un doctor só os pacientes cos que ten algunha cita
// (en Citas, ✏️ carga a cita xunto co seu paciente)
router.get("/:dni", autenticar, permitirRoles("admin", "doctor"), async (req, res) => {
    try {
        if (req.usuario.rol === "doctor") {
            const doctor = await doctorDoToken(req);
            if (!doctor || !(await Cita.exists({ pacienteDNI: req.params.dni, doctorId: doctor._id }))) {
                return res.status(403).json({ mensaje: "No tienes permiso para esta acción" });
            }
        }
        const paciente = await Paciente.findOne({ dnipac: req.params.dni });
        if (!paciente) {
            return res.status(404).json({ mensaje: "Paciente no encontrado" });
        }
        res.json(paciente);
    } catch (error) {
        console.error("ERROR AL OBTENER EL PACIENTE", error);
        res.status(500).json({ mensaje: "Error al obtener el paciente" });
    }
});

// desde aquí, o resto (listado, crear, modificar, eliminar) precisa token válido e rol admin
router.use(autenticar, permitirRoles("admin"));

//eliminar
router.delete("/:dni", async (req, res) => {
    try {
        const paciente = await Paciente.findOneAndDelete({ dnipac: req.params.dni });
        if (!paciente) {
            return res.status(404).json({ mensaje: "Paciente no encontrado" });
        }
        res.json({ mensaje: "Paciente eliminado" });
    } catch (error) {
        console.error("ERROR AL ELIMINAR PACIENTE", error);
        res.status(500).json({
            mensaje: "Error al eliminar el paciente"
        });
    };
});


// Crear 
router.post("/", async (req, res) => {
    try {
        const pacienteExistente = await Paciente.findOne( 
            {dnipac: req.body.dnipac,})
        // "campo" di ao frontend que dato está repetido (hai dous 409: DNI e teléfono)
        if (pacienteExistente){
            return res.status(409).json({
                mensaje: "Ya existe un paciente con este DNI",
                campo: "dnipac",
            })
        }
        // o teléfono non se pode repetir (petición do profesor)
        if (await Paciente.findOne({ movilpac: req.body.movilpac })) {
            return res.status(409).json({ mensaje: "Ya existe un paciente con este teléfono", campo: "movilpac" });
        }
        
        console.log("Datos Recibidos: ",req.body);
        const paciente = new Paciente(req.body);
        const nuevoPaciente = await paciente.save();
        res.status(201).json(nuevoPaciente);
        
    } catch (error) {
        console.error("ERROR AL CREAR PACIENTE",error);
        res.status(500).json({
            mensaje: "Error al crear el paciente"
        });
    };
});

//Obtener todos
router.get("/", async (req, res) => {
    try {
        const pacientes = await Paciente.find();  //es el select sql
        res.json(pacientes);
    } catch (error) {
        console.error("ERROR AL OBTENER PACIENTES", error);
        res.status(500).json({ mensaje: "Error al obtener los pacientes", error: error.message });
    };
});

//modificar
router.put("/:dni", async (req, res) => {
    try {
        // o DNI non se pode modificar: o paciente identifícase polo DNI da URL,
        // así que borramos dnipac (e o _id de MongoDB) do body aínda que alguén os envíe
        delete req.body.dnipac;
        delete req.body._id;
        // o teléfono non se pode repetir: buscamos outro paciente con el (excluíndo o que se modifica, $ne = distinto de)
        if (req.body.movilpac !== undefined &&
            await Paciente.findOne({ movilpac: req.body.movilpac, dnipac: { $ne: req.params.dni } })) {
            return res.status(409).json({ mensaje: "Ya existe un paciente con este teléfono", campo: "movilpac" });
        }
        // Replace garda o documento enteiro tal como vén (petición do profesor: PUT = substituír o rexistro).
        // Como arriba borramos dnipac do body, volvémolo poñer co DNI da URL: se non, o paciente quedaría gardado
        // sen DNI. Así o DNI nin se perde nin se pode cambiar (o da URL gaña sempre)
        const paciente = await Paciente.findOneAndReplace(
            { dnipac: req.params.dni },
            { ...req.body, dnipac: req.params.dni },
            { new: true }
        );
        if (!paciente) {
            return res.status(404).json({ mensaje: "Paciente no encontrado" });
        }
        res.json(paciente);
    } catch (error) {
        console.error("ERROR AL MODIFICAR PACIENTE", error);
        res.status(500).json({ mensaje: "Error al modificar el paciente", error: error.message });
    };
});


export default router;