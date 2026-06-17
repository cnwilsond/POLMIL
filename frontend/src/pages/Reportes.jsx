import Navbar from "../components/Navbar";

function Reportes() {

  const generarUsuarios = () => {

    window.open(
      "http://localhost:3000/api/reportes/usuarios",
      "_blank"
    );

  };

  const generarProductos = () => {

    window.open(
      "http://localhost:3000/api/reportes/productos",
      "_blank"
    );

  };

  const generarVentas = () => {

    window.open(
      "http://localhost:3000/api/reportes/ventas",
      "_blank"
    );

  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="display-6 fw-bold text-warning">
          Reportes del Sistema
        </h2>

        <div className="card p-4 mt-3 shadow">

          <h4>
            Reporte de Usuarios
          </h4>

          <button
            className="btn btn-dark"
            onClick={generarUsuarios}
          >
            Descargar PDF
          </button>

        </div>

        <div className="card p-4 mt-3 shadow">

          <h4>
            Reporte de Productos
          </h4>

          <button
            className="btn btn-primary"
            onClick={generarProductos}
          >
            Descargar PDF
          </button>

        </div>

        <div className="card p-4 mt-3 shadow">

          <h4>
            Reporte de Ventas
          </h4>

          <button
            className="btn btn-success"
            onClick={generarVentas}
          >
            Descargar PDF
          </button>

        </div>

      </div>
    </>
  );
}

export default Reportes;