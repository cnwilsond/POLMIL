const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "polmil_db"
});

conexion.connect((error) => {

  if (error) {
    console.log("Error al conectar con MySQL:");
    console.log(error);
    return;
  }

  console.log("MySQL conectado");

});

module.exports = conexion;