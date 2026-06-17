import Navbar from "../components/Navbar";
import { CardText } from "react-bootstrap";

function Estadisticas() {
  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h2 className="display-6 fw-bold text-warning">
          Estadísticas de Ventas</h2>

        <div className="card p-3 mt-3">
          <h4>Total Ventas del Mes</h4>
          <h3>Bs. 15,000</h3>
        </div>

        <div className="card p-3 mt-3">
          <h4>Producto Más Vendido</h4>
          <h3>Bota Táctica</h3>
        </div>

        <div className="card p-3 mt-3">
          <h4>Total Productos</h4>
          <h3>25</h3>
        </div>

      </div>
    </>
  );
}

export default Estadisticas;