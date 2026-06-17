require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes =
require("./routes/authRoutes");

const productoRoutes =
require("./routes/productoRoutes");

const usuarioRoutes =
require("./routes/usuarioRoutes");

const reporteRoutes =
require("./routes/reporteRoutes");

const app = express();

/* Middlewares */

app.use(cors());

app.use(express.json());

/* Rutas */

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/productos",
  productoRoutes
);

app.use(
"/api/usuarios",
usuarioRoutes
);

app.use(
    "/api/reportes",
    reporteRoutes
);

/* Ruta principal */

app.get("/", (req, res) => {

  res.send(
    "Servidor POL-MIL funcionando"
  );

});

/* Servidor */

const PORT =
process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(
    `Servidor iniciado en puerto ${PORT}`
  );

});