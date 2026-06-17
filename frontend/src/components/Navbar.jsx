import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

        <div className="logo-container">
            <img
            src={logo}
            alt="Logo POL-MIL"
            className="logo-img"
            />
            <h2 className="logo">
            POL-MIL
            </h2>
        </div>

      <ul className="nav-menu">

        <li>
          <Link to="/inicio" className="nav-link">
            Inicio
          </Link>
        </li>

        <li>
          <Link to="/productos" className="nav-link">
            Productos
          </Link>
        </li>

        <li>
          <Link to="/usuarios" className="nav-link">
            Usuarios
          </Link>
        </li>

        <li>
          <Link to="/ventas" className="nav-link">
            Ventas
          </Link>
        </li>

        <li>
          <Link to="/reportes" className="nav-link">
            Reportes
          </Link>
        </li>

        <li>
          <Link to="/estadisticas" className="nav-link">
            Estadísticas
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;