import { useState } from "react";

function FormUsuario() {

  const [usuario, setUsuario] = useState({
    nombre: "",
    correo: "",
    password: "",
    rol: ""
  });

  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  const guardarUsuario = (e) => {
    e.preventDefault();

    alert("Usuario registrado");
  };

  return (
    <form onSubmit={guardarUsuario}>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        className="form-control mb-3"
        onChange={handleChange}
      />

      <input
        type="email"
        name="correo"
        placeholder="Correo"
        className="form-control mb-3"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        className="form-control mb-3"
        onChange={handleChange}
      />

      <select
        name="rol"
        className="form-select mb-3"
        onChange={handleChange}
      >
        <option value="">
          Seleccione Rol
        </option>

        <option value="Administrador">
          Administrador
        </option>

        <option value="Vendedor">
          Vendedor
        </option>
      </select>

      <button
        className="btn btn-primary"
      >
        Guardar
      </button>

    </form>
  );
}

export default FormUsuario;