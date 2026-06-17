const express = require("express");
const router = express.Router();

const conexion = require("../config/db");

/* REGISTRO */
router.post("/registro", (req, res) => {

    const { nombre, correo, password, nivel_password } = req.body;

    const sql = `
    INSERT INTO usuarios
    (nombre, correo, password, nivel_password)
    VALUES (?,?,?,?)
    `;

    conexion.query(
        sql,
        [nombre, correo, password, nivel_password],
        (error) => {

            if (error) {
                console.log(error);
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario registrado"
            });

        }
    );

});

/* LOGIN */
router.post("/login", (req, res) => {

    const { correo, password } = req.body;

    console.log("Correo recibido:", correo);
    console.log("Password recibido:", password);

    conexion.query(
        "SELECT * FROM usuarios WHERE correo = ? AND password = ?",
        [correo, password],
        (error, resultado) => {

            if (error) {
                console.log(error);
                return res.status(500).json(error);
            }

            console.log("Resultado SQL:", resultado);

            if (resultado.length === 0) {
                return res.status(401).json({
                    mensaje: "Correo o contraseña incorrectos"
                });
            }

            res.json({
                mensaje: "Bienvenido",
                usuario: resultado[0]
            });

        }
    );

});
module.exports = router;