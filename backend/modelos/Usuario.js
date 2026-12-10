import mongoose from "mongoose";

const UsuarioSchema = new mongoose.Schema (
    {
        // REQ-009: DNI e correo únicos entre as contas (MongoDB crea os índices ao arrancar;
        // só se poden crear se a BD non ten xa duplicados: a ruta /registrar compróbao igualmente)
        dniusu: { type: String ,required: true, unique: true },
        mailusu: { type: String ,required: true, unique: true },
        passusu: { type: String ,required: true, default: "" },
        // REQ-010: quen non é doctor nin paciente gárdase co rol baleiro (""). Sen "required":
        // mongoose trata un texto baleiro coma "falta o dato" e non deixaría gardalo.
        // default "" (indicación do profesor): se non se indica o rol, a conta queda sen clasificar
        rol: {
            type: String,
            enum: ["admin", "doctor", "paciente", ""],
            default: ""
        },
        // política de privacidade aceptada ao crear a conta (indicación do profesor: antes era lopdpac no Paciente)
        lopdusu: { type: Boolean, required: true },
    },
    {
        collection: "usuarios"
    }
);

export default mongoose.model("Usuario", UsuarioSchema);