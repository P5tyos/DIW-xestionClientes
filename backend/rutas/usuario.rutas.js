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
    if (!dniusu || !mailusu || ! passusu) {
        return res.status(400).json({message: "Todos los campos son obligatorios!"})
    }
    
    try {
        const existeUser = await Usuario.findOne({dniusu});
        if (existeUser){
            return res.status(400).json({message: "El usuario ya existe!"})
        } else {
            // só se pode rexistrar quen xa está dado de alta no centro. O rol sae de onde se atopa:
            // - o correo é dun doctor (maildoc, sen distinguir maiúsculas) → "doctor" (aínda que o DNI tamén sexa dun paciente)
            // - se non, o DNI é dun paciente (dnipac) → "paciente"
            // - se non está en ningunha lista → erro 403 (non se crea a conta)
            // O nome non se garda no usuario (o modelo non o ten): o login búscao co mesmo DNI ou correo
            const doctor = await Doctor.findOne({ maildoc: mailusu }).collation({ locale: "es", strength: 2 });
            const paciente = doctor ? null : await Paciente.findOne({ dnipac: dniusu });
            if (!doctor && !paciente) {
                return res.status(403).json({ message: "No se puede registrar: hay que estar dado de alta en el centro." });
            }
            const rol = doctor ? "doctor" : "paciente";

            const haseadaPassword = await bcrypt.hash(passusu, 10);
            const nuevoUsuario = new Usuario({dniusu, mailusu, passusu: haseadaPassword, rol});
            await nuevoUsuario.save();
            return res.status(201).json({ message: "Usuario registrado con éxito!", rol });
        }
    } catch (error) {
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

    // Si las credenciales son correctas, generamos un token JWT.
    // Este token contiene información del usuario:
    // - id: identificador del usuario en MongoDB.
    // - dniusu: DNI del usuario.
    // - mailusu: correo electrónico.
    // - rol: tipo de usuario (doctor o paciente).
    //
    // El token se firma utilizando la clave secreta JWT_SECRET
    // y tendrá una duración de 8 horas.
    const token = jwt.sign(
      {
        id: usuario._id,
        dniusu: usuario.dniusu,
        mailusu: usuario.mailusu,
        rol: usuario.rol,
      },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    // Si el inicio de sesión es correcto, devolvemos:
    // - Un mensaje de confirmación.
    // - El token JWT generado.
    // - El DNI del usuario.
    // - El correo electrónico.
    // - El rol asignado.
    //
    // El cliente podrá utilizar el token para identificarse
    // en futuras peticiones a rutas protegidas.
    // nome para o saúdo de Inicio: o usuario non garda o nome, así que o buscamos onde está.
    // Paciente → polo DNI; doctor → polo correo (os doctores non teñen DNI), sen distinguir maiúsculas
    // (collation strength 2); admin → "Administrador". Se non se atopa, vai baleiro e a páxina saúda sen nome
    let nome = "";
    if (usuario.rol === "paciente") {
      const paciente = await Paciente.findOne({ dnipac: usuario.dniusu });
      nome = paciente?.nomepac ?? "";
    } else if (usuario.rol === "doctor") {
      const doctor = await Doctor.findOne({ maildoc: usuario.mailusu }).collation({ locale: "es", strength: 2 });
      nome = doctor?.nomedoc ?? "";
    } else if (usuario.rol === "admin") {
      // o admin tamén pode ter unha ficha de paciente co seu DNI (para o saúdo co seu nome); se non, "Administrador"
      const paciente = await Paciente.findOne({ dnipac: usuario.dniusu });
      nome = paciente?.nomepac ?? "Administrador";
    }

    return res.json({
      message: "Inicio de sesión correcto",
      token,
      dniusu: usuario.dniusu,
      mailusu: usuario.mailusu,
      rol: usuario.rol,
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
