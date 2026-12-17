import express from "express";
import Cita from "../modelos/Cita.js";
import Paciente from "../modelos/Paciente.js";
import { autenticar, permitirRoles } from "../middleware/autenticacion.js";
import { doctorDoToken } from "../middleware/doctorDoToken.js";

const router = express.Router();

// todas as rutas de citas precisan sesión iniciada (token válido); cada unha di despois que roles poden
router.use(autenticar);

// campos que un doctor pode cambiar nas súas citas (o resto só o admin)
const CAMPOS_DOCTOR = ["diagnostico", "tratamiento", "estado"];

// nomes dos pacientes dunhas citas nunha soa consulta (non unha por cita): engade a cada cita nomePaciente
// ("Nome Apelido"; "" se o paciente xa non existe, e a páxina mostra entón un aviso)
async function conNomePaciente(citas) {
    const dnis = [...new Set(citas.map((c) => c.pacienteDNI))];
    const pacientes = await Paciente.find({ dnipac: { $in: dnis } }, { dnipac: 1, nomepac: 1, apelpac: 1 }).lean();
    const nomes = Object.fromEntries(pacientes.map((p) => [p.dnipac, `${p.nomepac} ${p.apelpac}`]));
    return citas.map((c) => ({ ...c, nomePaciente: nomes[c.pacienteDNI] ?? "" }));
}

// As citas da persoa con sesión COMO PACIENTE (Área persoal), polo DNI do seu token: o paciente, o doctor e o admin
// (así un doctor ve as súas citas persoais sen pechar sesión). Do doutor de cada cita só o nome e a especialidade.
// Vai antes de "/" e de "/:id" para que "me" non se tome coma un _id
router.get("/me", permitirRoles("paciente", "doctor", "admin"), async (req, res) => {
    try {
        const citas = await Cita.find({ pacienteDNI: req.usuario.dniusu }).populate("doctorId", "nomedoc apeldoc espedoc").lean();
        res.json(await conNomePaciente(citas));
    } catch (error) {
        console.error("ERROR AL OBTENER MIS CITAS", error);
        res.status(500).json({ mensaje: "Error al obtener las citas" });
    }
});

// Obter as citas (populate cambia o doctorId polos datos completos do doctor), segundo o rol:
// admin → todas; doctor → as súas; paciente → as súas (polo DNI do token).
// Cada cita leva tamén nomePaciente (plan de roles, paso 4): a cita só garda o DNI e os doctores
// xa non poden pedir a lista de pacientes, así que o servidor engade o nome
router.get("/", permitirRoles("admin", "doctor", "paciente"), async (req, res) => {
    try {
        let filtro = {};
        if (req.usuario.rol === "doctor") {
            const doctor = await doctorDoToken(req);
            if (!doctor) {
                return res.json([]); // un doctor sen ficha non ten citas
            }
            filtro = { doctorId: doctor._id };
        } else if (req.usuario.rol === "paciente") {
            filtro = { pacienteDNI: req.usuario.dniusu };
        }
        // lean(): obxectos simples (non documentos de mongoose), así podemos engadirlles o campo nomePaciente
        // o paciente só recibe do doutor o que ve na páxina (nome e especialidade), non o seu teléfono nin o seu correo
        const camposDoctor = req.usuario.rol === "paciente" ? "nomedoc apeldoc espedoc" : "";
        const citas = await Cita.find(filtro).populate("doctorId", camposDoctor).lean();
        // o admin non ve os datos clínicos de ninguén (privacidade; petición do profesor): quitámolos aquí, no servidor
        // (ocultalos só na páxina non abonda: verianse nas ferramentas do navegador). Só sabe SE os hai (temDatosClinicos),
        // para avisar ao eliminar unha cita
        if (req.usuario.rol === "admin") {
            citas.forEach((c) => {
                c.temDatosClinicos = Boolean(c.diagnostico || c.tratamiento);
                delete c.diagnostico;
                delete c.tratamiento;
            });
        }
        res.json(await conNomePaciente(citas));
    } catch (error) {
        console.error("ERROR AL OBTENER CITAS", error);
        res.status(500).json({ mensaje: "Error al obtener las citas" });
    }
});

// Crear (só o admin)
router.post("/", permitirRoles("admin"), async (req, res) => {
    try {
        // comprobamos que existe un paciente con ese DNI
        const paciente = await Paciente.findOne({ dnipac: req.body.pacienteDNI });
        if (!paciente) {
            return res.status(404).json({ mensaje: "Paciente no encontrado" });
        }
        // o admin non escribe datos clínicos: unha cita nova empeza sen diagnóstico nin tratamento (os do body ignóranse)
        const cita = new Cita({ ...req.body, diagnostico: "", tratamiento: "" });
        const novaCita = await cita.save();
        res.status(201).json(novaCita);
    } catch (error) {
        console.error("ERROR AL CREAR CITA", error);
        res.status(500).json({ mensaje: "Error al crear la cita" });
    }
});

// Modificar (a cita identifícase polo _id da URL): o admin todo; o doctor só as súas citas e só CAMPOS_DOCTOR
router.put("/:id", permitirRoles("admin", "doctor"), async (req, res) => {
    try {
        delete req.body._id; // o _id non se pode cambiar
        if (req.usuario.rol === "doctor") {
            const doctor = await doctorDoToken(req);
            // só se copian os campos permitidos; calquera outro dato do body ignórase.
            // Aquí updateOne (non Replace): o doctor non envía a cita enteira, e Replace borraría o resto
            const cambios = {};
            for (const campo of CAMPOS_DOCTOR) {
                if (req.body[campo] !== undefined) cambios[campo] = req.body[campo];
            }
            const cita = doctor && await Cita.findOneAndUpdate(
                { _id: req.params.id, doctorId: doctor._id }, // ten que ser unha cita súa
                { $set: cambios },
                { new: true }
            );
            if (!cita) {
                return res.status(404).json({ mensaje: "Cita no encontrada" });
            }
            return res.json(cita);
        }
        // Replace garda a cita enteira tal como vén (petición do profesor; os campos que xa non se usan, coma
        // observacions, desaparecen). findOneAndReplace co _id: mongoose non ten "findByIdAndReplace"
        // o admin non ve nin cambia os datos clínicos: o Replace gárdaos tal como estaban (se non, borraríanse, porque
        // a páxina do admin non os ten) e ignora os que viñesen no body
        const gardada = await Cita.findById(req.params.id).lean();
        if (!gardada) {
            return res.status(404).json({ mensaje: "Cita no encontrada" });
        }
        const cita = await Cita.findOneAndReplace(
            { _id: req.params.id },
            { ...req.body, diagnostico: gardada.diagnostico ?? "", tratamiento: gardada.tratamiento ?? "" },
            { new: true }
        );
        if (!cita) {
            return res.status(404).json({ mensaje: "Cita no encontrada" });
        }
        res.json(cita);
    } catch (error) {
        console.error("ERROR AL MODIFICAR CITA", error);
        res.status(500).json({ mensaje: "Error al modificar la cita" });
    }
});

// Eliminar (só o admin: plan de roles, REQ-027)
router.delete("/:id", permitirRoles("admin"), async (req, res) => {
    try {
        const cita = await Cita.findByIdAndDelete(req.params.id);
        if (!cita) {
            return res.status(404).json({ mensaje: "Cita no encontrada" });
        }
        res.json({ mensaje: "Cita eliminada" });
    } catch (error) {
        console.error("ERROR AL ELIMINAR CITA", error);
        res.status(500).json({ mensaje: "Error al eliminar la cita" });
    }
});

export default router;
