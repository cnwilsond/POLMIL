import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const ingresar = async () => {

  try {

    const respuesta = await api.post(
      "/auth/login",
      {
        correo,
        password
      }
    );

    alert(respuesta.data.mensaje);

    navigate("/inicio");

  } catch (error) {

    alert(
      error.response?.data?.mensaje ||
      "Correo o contraseña incorrectos"
    );

  }

};
  /*const ingresar = () => {

  alert("Botón funcionando");

  navigate("/inicio");

};
*/

  return (

    <div className="login-container">

      <div className="login-box">

        <h1>
          Control de Ventas POL-MIL
        </h1>

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) =>
            setCorreo(e.target.value)
          }
        />

        <br /><br />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <br /><br />

        <button
          className="btn-polmil"
          onClick={ingresar}
        >
          Ingresar
        </button>

        <br /><br />

        <Link to="/registro">
          Crear cuenta
        </Link>

      </div>

    </div>

  );

}

export default Login;