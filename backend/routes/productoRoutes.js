const express = require("express");
const router = express.Router();

const conexion = require("../config/db");

/* ==========================================
   OBTENER TODOS LOS PRODUCTOS
========================================== */

router.get("/", (req, res) => {

  const sql =
    "SELECT * FROM productos WHERE estado = TRUE";

  conexion.query(sql, (error, resultados) => {

    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);

  });

});

/* ==========================================
   OBTENER PRODUCTO POR ID
========================================== */

router.get("/:id", (req, res) => {

  const { id } = req.params;

  const sql =
    "SELECT * FROM productos WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {

    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultado[0]);

  });

});

/* ==========================================
   CREAR PRODUCTO
========================================== */

router.post("/", (req, res) => {

  const {
    nombre,
    categoria,
    precio,
    stock
  } = req.body;

  const sql = `
    INSERT INTO productos
    (
      nombre,
      categoria,
      precio,
      stock
    )
    VALUES (?, ?, ?, ?)
  `;

  conexion.query(

    sql,

    [
      nombre,
      categoria,
      precio,
      stock
    ],

    (error, resultado) => {

      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Producto guardado",
        id: resultado.insertId
      });

    }

  );

});

/* ==========================================
   ACTUALIZAR PRODUCTO
========================================== */

router.put("/:id", (req, res) => {

  const { id } = req.params;

  const {
    nombre,
    categoria,
    precio,
    stock
  } = req.body;

  const sql = `
    UPDATE productos
    SET
      nombre=?,
      categoria=?,
      precio=?,
      stock=?
    WHERE id=?
  `;

  conexion.query(

    sql,

    [
      nombre,
      categoria,
      precio,
      stock,
      id
    ],

    (error) => {

      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Producto actualizado"
      });

    }

  );

});

/* ==========================================
   ELIMINACION LOGICA
========================================== */

router.delete("/:id", (req, res) => {

  const { id } = req.params;

  const sql = `
    UPDATE productos
    SET estado = FALSE
    WHERE id = ?
  `;

  conexion.query(

    sql,

    [id],

    (error) => {

      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Producto eliminado"
      });

    }

  );

});

module.exports = router;