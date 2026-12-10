import Doctor from "../modelos/Doctor.js";

// ficha de doctor do usuario que fixo a petición, polo correo gardado no seu token (req.usuario, de autenticar).
// Os doctores non teñen DNI: identifícanse polo correo (maildoc), sen distinguir maiúsculas (collation strength 2).
// Devolve null se non hai ningún doctor con ese correo
export async function doctorDoToken(req) {
  if (!req.usuario?.mailusu) return null;
  return Doctor.findOne({ maildoc: req.usuario.mailusu }).collation({ locale: "es", strength: 2 });
}
