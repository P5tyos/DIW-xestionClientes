import express from "express";
import bycript from "bycrypt";
import Usuario from "../modelos/Usuario";

const router = express.Router();

    //registro deusuario post
router.get("/registrar", async (req, res) => {
    const { dniusu, mailusu, passusu } = req.body;
    if (!dniusu || !mailusu || ! passusu) {
        return res.status(400).json({message: "Todos los campos son obligatorios!"})
    }
    
    try {
        const existeUser = await Usuario.findOne({dniusu});
        if (existeUser){
            return res.status(400).json({message: "El usuario ya existe!"})
        } else {
            const haseadaPassword = await bycript.hash(passusu, 10);
            const nuevoUsuario = new Usuario({dniusu, mailusu, passusu: haseadaPassword});
            await nuevoUsuario.save();
            return res.status(201).json({ message: "Usuario registrado con éxito!"});
        }
    } catch (error) {
        console.error("Error al registrar el usuario:", error);
        return res.status(500).json({message: "Error al registrar el usuario"});
    }
})
