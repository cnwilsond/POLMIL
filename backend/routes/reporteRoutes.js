const express = require("express");
const router = express.Router();
const PDFDocument = require("pdfkit");

const conexion = require("../config/db");

/* REPORTE USUARIOS */

router.get("/usuarios", (req, res) => {

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=usuarios.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20);
    doc.text("REPORTE DE USUARIOS");

    doc.moveDown();

    conexion.query(

        "SELECT * FROM usuarios WHERE estado=TRUE",

        (error, usuarios) => {

            if(error){
                return res.status(500).json(error);
            }

            usuarios.forEach((u) => {

                doc.text(
                    `ID: ${u.id}`
                );

                doc.text(
                    `Nombre: ${u.nombre}`
                );

                doc.text(
                    `Correo: ${u.correo}`
                );

                doc.text(
                    `Rol: ${u.rol}`
                );

                doc.moveDown();

            });

            doc.end();

        }

    );

});

/* REPORTE PRODUCTOS */

router.get("/productos", (req, res) => {

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=productos.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20);
    doc.text("REPORTE DE PRODUCTOS");

    doc.moveDown();

    conexion.query(

        "SELECT * FROM productos WHERE estado=TRUE",

        (error, productos) => {

            if(error){
                return res.status(500).json(error);
            }

            productos.forEach((p) => {

                doc.text(
                    `ID: ${p.id}`
                );

                doc.text(
                    `Producto: ${p.nombre}`
                );

                doc.text(
                    `Precio: Bs. ${p.precio}`
                );

                doc.text(
                    `Stock: ${p.stock}`
                );

                doc.moveDown();

            });

            doc.end();

        }

    );

});

/* REPORTE VENTAS */

router.get("/ventas", (req, res) => {

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=ventas.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20);
    doc.text("REPORTE DE VENTAS");

    doc.moveDown();

    conexion.query(

        "SELECT * FROM ventas",

        (error, ventas) => {

            if(error){
                return res.status(500).json(error);
            }

            ventas.forEach((v) => {

                doc.text(
                    `ID Venta: ${v.id}`
                );

                doc.text(
                    `Cliente: ${v.cliente}`
                );

                doc.text(
                    `Fecha: ${v.fecha}`
                );

                doc.text(
                    `Total: Bs. ${v.total}`
                );

                doc.text(
                    `Detalle: ${v.detalle}`
                );

                doc.moveDown();

            });

            doc.end();

        }

    );

});

module.exports = router;