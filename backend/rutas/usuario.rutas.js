import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Usuario from "../modelos/Usuario.js";
import Paciente from "../modelos/Paciente.js";
import Doctor from "../modelos/Doctor.js";

const router = express.Router();

// clave para firmar os tokens (JWT): vén do .env (cada ordenador ten o seu)
const JWT_SECRET = process.env.JWT_SECRET;

    //registro deusuario post (POST: os datos van no corpo da petición; un GET non leva corpo)
router.post("/registrar", async (req, res) => {
    // normalizamos igual que /login busca: DNI en maiúsculas e correo en minúsculas, sen espazos nos extremos.
    // Se non, un usuario gardado como "12345678z" ou "Ana@Mail.com" nunca podería iniciar sesión.
    // String(… ?? "") evita un erro se o campo non chega (undefined) ou non é texto
    const dniusu = String(req.body.dniusu ?? "").trim().toUpperCase();
    const mailusu = String(req.body.mailusu ?? "").trim().toLowerCase();
    const { passusu } = req.body; // o contrasinal non se toca: os espazos e as maiúsculas forman parte del
    const lopdusu = req.body.lopdusu === true; // aceptou a política de privacidade (só vale true, non "true" nin 1)
    if (!dniusu || !mailusu || ! passusu) {
        return res.status(400).json({message: "Todos los campos son obligatorios!"})
    }
    // sen aceptar a política de privacidade non se crea a conta (indicación do profesor)
    if (!lopdusu) {
        return res.status(400).json({ message: "Hay que aceptar la política de privacidad para crear la cuenta." });
    }
    
    try {
        // REQ-009: nin o DNI nin o correo poden estar xa nunha conta. 409 = conflito, coma no resto da API
        const existeUser = await Usuario.findOne({ $or: [{ dniusu }, { mailusu }] });
        if (existeUser){
            const campo = existeUser.dniusu === dniusu ? "DNI/NIE" : "correo";
            return res.status(409).json({ message: `Ya existe una cuenta con ese ${campo}.`, campo });
        } else {
            // REQ-010: o rol sae de onde se atopa, con esta prioridade:
            // - o correo é dun doctor (maildoc, sen distinguir maiúsculas) → "doctor" (aínda que o DNI tamén sexa dun paciente)
            // - se non, o DNI é dun paciente (dnipac) → "paciente"
            // - se non está en ningunha lista → "" (rol baleiro: usuario sen clasificar; a conta créase igual)
            // O nome non se garda no usuario (o modelo non o ten): o login búscao co mesmo DNI ou correo
            const doctor = await Doctor.findOne({ maildoc: mailusu }).collation({ locale: "es", strength: 2 });
            const paciente = doctor ? null : await Paciente.findOne({ dnipac: dniusu });
            const rol = doctor ? "doctor" : paciente ? "paciente" : "";

            const haseadaPassword = await bcrypt.hash(passusu, 10);
            const nuevoUsuario = new Usuario({dniusu, mailusu, passusu: haseadaPassword, rol, lopdusu});
            await nuevoUsuario.save();
            return res.status(201).json({ message: "Usuario registrado con éxito!", rol });
        }
    } catch (error) {
        // dous rexistros co mesmo DNI ou correo á vez: o segundo choca co índice unique (código 11000)
        if (error.code === 11000) {
            return res.status(409).json({ message: "Ya existe una cuenta con ese DNI/NIE o correo." });
        }
        console.error("Error al registrar el usuario:", error);
        return res.status(500).json({message: "Error al registrar el usuario"});
    }
});

// INICIO DE SESIÓN

// Definimos una ruta POST para permitir que los usuarios inicien sesión.
// Se puede acceder utilizando el DNI o el correo electrónico.
router.post("/login", async (req, res) => {

  // Obtenemos el identificador del usuario. Se aceptan dos posibles nombres de campo:
  // dniusu, mailusu  Si no se recibe ninguno, se utiliza una cadena vacía.
  const identificador = (
  req.body.usuario ||
  req.body.dniusu?.toUpperCase() ||
  req.body.mailusu ||
  ""
).trim();


  // Obtenemos la contraseña. // Se aceptan los campos passusu o password.
  const passusu = req.body.passusu || req.body.password || "";

  // Comprobamos que se hayan introducido tanto el identificador como la contraseña.
  if (!identificador || !passusu) {
    return res.status(400).json({
      message: "Debe indicar usuario (DNI o correo) y contraseña",
    });
  }

  try {

    // Buscamos al usuario en la base de datos. Comparamos el identificador con el DNI en mayúsculas
    // o con el correo electrónico en minúsculas El operador $or permite comprobar ambas posibilidades.
    const usuario = await Usuario.findOne({
      $or: [
        { dniusu: identificador.toUpperCase() },
        { mailusu: identificador.toLowerCase() },
      ],
    });

    // Si no encontramos ningún usuario con ese DNI o correo, error 401 (no autorizado).
    if (!usuario) {
      return res.status(401).json({
        message: "Credenciales incorrectas"
      });
    }

    // Comparamos la contraseña introducida con el hash  almacenado en la base de datos mediante bcrypt.
    // bcrypt.compare comprueba si ambas contraseñas coinciden sin necesidad de descifrar el hash.
    const passwordValida = await bcrypt.compare(
      passusu,
      usuario.passusu
    );

    // Si la contraseña no es correcta, rechazamos el acceso.
    if (!passwordValida) {
      return res.status(401).json({
        message: "Credenciales incorrectas"
      });
    }

    // REQ-011: o rol da sesión depende de CON QUE se entra (non só do rol gardado):
    // - co DNI dun paciente (dnipac) → "paciente"
    // - co correo dun doctor (maildoc, sen distinguir maiúsculas) → "doctor"
    // - noutro caso → o rol gardado na conta (ex.: un doctor que entra co seu DNI, ou un usuario sen clasificar "")
    // Así unha persoa que é doctor e paciente entra cun rol ou co outro segundo o identificador (SC-003).
    // O admin é sempre "admin" (a súa conta pode ter tamén unha ficha de paciente co mesmo DNI, para o saúdo)
    const entrouPorDni = usuario.dniusu === identificador.toUpperCase();
    let rol = usuario.rol;
    if (usuario.rol !== "admin") {
      if (entrouPorDni && await Paciente.exists({ dnipac: usuario.dniusu })) {
        rol = "paciente";
      } else if (!entrouPorDni && await Doctor.exists({ maildoc: usuario.mailusu }).collation({ locale: "es", strength: 2 })) {
        rol = "doctor";
      }
    }

    // nome para o saúdo de Inicio, segundo o rol da sesión (o usuario non garda o nome):
    // paciente → polo DNI; doctor → polo correo; admin → a súa ficha de paciente se a ten, se non "Administrador";
    // sen clasificar → baleiro (a páxina saúda sen nome)
    let nome = "";
    if (rol === "paciente" || rol === "admin") {
      const paciente = await Paciente.findOne({ dnipac: usuario.dniusu });
      nome = paciente?.nomepac ?? (rol === "admin" ? "Administrador" : "");
    } else if (rol === "doctor") {
      const doctor = await Doctor.findOne({ maildoc: usuario.mailusu }).collation({ locale: "es", strength: 2 });
      nome = doctor?.nomedoc ?? "";
    }

    // Si las credenciales son correctas, generamos un token JWT.
    // Este token contiene información del usuario:
    // - id: identificador del usuario en MongoDB.
    // - dniusu: DNI del usuario.
    // - mailusu: correo electrónico.
    // - rol: tipo de usuario (doctor o paciente): o rol DA SESIÓN calculado arriba (REQ-011).
    //
    // El token se firma utilizando la clave secreta JWT_SECRET
    // y tendrá una duración de 8 horas.
    const token = jwt.sign(
      {
        id: usuario._id,
        dniusu: usuario.dniusu,
        mailusu: usuario.mailusu,
        rol,
      },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    return res.json({
      message: "Inicio de sesión correcto",
      token,
      dniusu: usuario.dniusu,
      mailusu: usuario.mailusu,
      rol,
      nome,
    });

  } catch (error) {

    // Capturamos cualquier error producido durante el inicio de sesión
    // y lo mostramos en la consola del servidor.
    console.error("Error al iniciar sesión:", error);

    // Devolvemos un error 500 si se produce un fallo interno.
    return res.status(500).json({
      message: "Error al iniciar sesión"
    });
  }
})

export default router;
