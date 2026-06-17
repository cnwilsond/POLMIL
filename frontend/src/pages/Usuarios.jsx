import { useState } from "react";
import Navbar from "../components/Navbar";

function Usuarios() {

  const [usuarios, setUsuarios] = useState([
    {
      id: 1,
      nombre: "Administrador",
      correo: "admin@polmil.com",
      rol: "Administrador"
    },
    {
      id: 2,
      nombre: "Vendedor",
      correo: "ventas@polmil.com",
      rol: "Vendedor"
    }
  ]);

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [rol, setRol] = useState("Vendedor");

  const [editando, setEditando] = useState(false);
  const [idEditar, setIdEditar] = useState(null);

  // AGREGAR USUARIO
  const agregarUsuario = () => {

    if (
      nombre === "" ||
      correo === ""
    ) {
      alert("Complete todos los campos");
      return;
    }

    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre,
      correo,
      rol
    };

    setUsuarios([
      ...usuarios,
      nuevoUsuario
    ]);

    limpiarFormulario();
  };

  // EDITAR USUARIO
  const editarUsuario = (usuario) => {

    setNombre(usuario.nombre);
    setCorreo(usuario.correo);
    setRol(usuario.rol);

    setEditando(true);
    setIdEditar(usuario.id);
  };

  // ACTUALIZAR USUARIO
  const actualizarUsuario = () => {

    const nuevosUsuarios =
      usuarios.map((u) =>

        u.id === idEditar
          ? {
              ...u,
              nombre,
              correo,
              rol
            }
          : u

      );

    setUsuarios(nuevosUsuarios);

    limpiarFormulario();
  };

  // ELIMINAR USUARIO
  const eliminarUsuario = (id) => {

    if (
      window.confirm(
        "¿Desea eliminar este usuario?"
      )
    ) {

      const nuevosUsuarios =
        usuarios.filter(
          (u) => u.id !== id
        );

      setUsuarios(nuevosUsuarios);

    }
  };

  const limpiarFormulario = () => {

    setNombre("");
    setCorreo("");
    setRol("Vendedor");

    setEditando(false);
    setIdEditar(null);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="display-6 fw-bold text-warning">
          Usuarios
        </h2>

        {/* FORMULARIO */}

        <div className="card p-3 mb-4 shadow">

          <input
            type="text"
            className="form-control mb-2"
            placeholder="Nombre"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
          />

          <input
            type="email"
            className="form-control mb-2"
            placeholder="Correo"
            value={correo}
            onChange={(e) =>
              setCorreo(e.target.value)
            }
          />

          <select
            className="form-select mb-3"
            value={rol}
            onChange={(e) =>
              setRol(e.target.value)
            }
          >
            <option>
              Administrador
            </option>

            <option>
              Vendedor
            </option>

            <option>
              Supervisor
            </option>
          </select>

          {!editando ? (

            <button
              className="btn btn-success"
              onClick={agregarUsuario}
            >
              Agregar Usuario
            </button>

          ) : (

            <button
              className="btn btn-warning"
              onClick={actualizarUsuario}
            >
              Actualizar Usuario
            </button>

          )}

        </div>

        {/* TABLA */}

        <table className="table table-striped table-hover">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>

          </thead>

          <tbody>

            {usuarios.map((usuario) => (

              <tr key={usuario.id}>

                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.correo}</td>
                <td>{usuario.rol}</td>

                <td>

                  <button
                    className="btn btn-warning me-2"
                    onClick={() =>
                      editarUsuario(usuario)
                    }
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      eliminarUsuario(usuario.id)
                    }
                  >
                    Eliminar
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Usuarios;