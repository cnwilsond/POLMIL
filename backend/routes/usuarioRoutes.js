const express = require("express");
const router = express.Router();

const conexion = require("../config/db");

// MOSTRAR USUARIOS
router.get("/",(req,res)=>{

    conexion.query(

        "SELECT * FROM usuarios WHERE estado=TRUE",

        (error,resultados)=>{

            if(error){
                return res.status(500).json(error);
            }

            res.json(resultados);

        }

    );

});

// AGREGAR USUARIO
router.post("/", (req, res) => {

    const {
        nombre,
        correo,
        password,
        rol,
        nivel_password
    } = req.body;

    const sql = `
    INSERT INTO usuarios
    (
        nombre,
        correo,
        password,
        rol,
        nivel_password
    )
    VALUES (?,?,?,?,?)
    `;

    conexion.query(

        sql,

        [
            nombre,
            correo,
            password,
            rol,
            nivel_password
        ],

        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario agregado"
            });

        }

    );

});

// ACTUALIZAR USUARIO
router.put("/:id", (req, res) => {

    const { id } = req.params;

    const {
        nombre,
        correo,
        rol
    } = req.body;

    const sql = `
    UPDATE usuarios
    SET
        nombre=?,
        correo=?,
        rol=?
    WHERE id=?
    `;

    conexion.query(

        sql,

        [
            nombre,
            correo,
            rol,
            id
        ],

        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario actualizado"
            });

        }

    );

});

// ELIMINAR LOGICAMENTE
router.delete("/:id", (req, res) => {

    const { id } = req.params;

    conexion.query(

        "UPDATE usuarios SET estado=FALSE WHERE id=?",

        [id],

        (error, resultado) => {

            if(error){
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Usuario eliminado"
            });

        }

    );

});

module.exports = router;