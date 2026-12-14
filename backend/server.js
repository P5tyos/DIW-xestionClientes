import express from 'express';
import fs from 'fs';
import cors from 'cors';
import "dotenv/config";
import mongoose from "mongoose";
import pacientesRutas from './rutas/pacientes.rutas.js';
import doctoresRutas from './rutas/doctores.rutas.js';
import citasRutas from './rutas/citas.rutas.js';
import bcrypt from "bcrypt";
import Usuario from "./modelos/Usuario.js";
import authRutas from "./rutas/usuario.rutas.js"
import { autenticar } from "./middleware/autenticacion.js";

//creamos la aplicación de express
const app = express()
app.use(cors());
app.use(express.json());
app.use('/api/pacientes', pacientesRutas);
app.use('/api/doctores', doctoresRutas);
app.use('/api/citas', citasRutas);
app.use('/api/auth', authRutas);


//usa el port devinido en las variables del entorno y si no coge el 3000
const PORT = process.env.PORT || 3000;

//url connexion con mongodb
const MONGO_URI = process.env.MONGO_URI;

//creamos el cliente mongoDB (la cadena de connexion)
//const client = new MongoClient(MONGO_URI);        creo que ya no hace falta

//ruta de la api para obtener provincias y municipios
app.get('/api/municipios', (req, res) => {
    console.log('Petición recibida')
        //leemos el fichero Json
        const datos = fs.readFileSync(
            './backend/data/municipios.json', 
            'utf-8'
        )
    //convertimos el texto JSON en un objecto JavaScript
    const datosJson = JSON.parse(datos)
    //enviamos los datos comorespuesta al cliente
    res.json(datosJson)
})

//ruta de la api para obtener ESPECIALIDADES
app.get('/api/especialidades', (req, res) => {
    console.log('Petición recibida')
    //leemos el fichero Json
        const datos = fs.readFileSync(
            './backend/data/especialidades.json', 
            'utf-8'
        )
    //convertimos el texto JSON en un objecto JavaScript
    const datosJson = JSON.parse(datos)
    //enviamos los datos comorespuesta al cliente web
    res.json(datosJson)
})

// XXXXXXXXXX step1: create tarifas.json step2: this step: load in the data from Json and transform it into a JS object XXXXXXXXXXXX
//ruta de la api para obtener TARIFAS
// precisa sesión iniciada (calquera rol): as tarifas non son públicas (decisión do alumno)
app.get('/api/tarifas', autenticar, (req, res) => {
    console.log('Petición recibida')
    //leemos el fichero Json
        const datos = fs.readFileSync(
            './backend/data/tarifas.json', 
            'utf-8'
        )
    //convertimos el texto JSON en un objecto JavaScript
    const datosJson = JSON.parse(datos)
    //enviamos los datos comorespuesta al cliente web
    res.json(datosJson)
})

async function creaAdmin() {
    const existeAdmin = await Usuario.findOne({rol: "admin"});
    if (!existeAdmin){
        const passHash = await bcrypt.hash("admin123", 10)
        await Usuario.create ({
            dniusu: "99999999R",
            mailusu: "admin@sanidadteis.com",
            passusu: passHash,
            rol: "admin",
            lopdusu: true, // o modelo Usuario esíxeo (required); sen el o admin non se crearía e o servidor non arrancaría
        });
    }
}

//ponemos el servidor a escuchar en el puerto 3000
async function iniciaServer() {
    try {
        //conncetamos con mongo db
        await mongoose.connect(MONGO_URI);
        console.log("Connectado a MongoDB");
        await creaAdmin();
        app.listen(PORT, () => {
            console.log(`Servidor funcionando en http://localhost:${PORT}`);
            });
        }
    catch(error){
        console.error("Error de connexion", error);
    }
}

iniciaServer();
