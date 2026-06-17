function TablaUsuarios({ usuarios }) {

  return (
    <table className="table table-bordered">

      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Rol</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>

        {usuarios.map((u) => (

          <tr key={u.id}>

            <td>{u.id}</td>
            <td>{u.nombre}</td>
            <td>{u.correo}</td>
            <td>{u.rol}</td>

            <td>

              <button
                className="btn btn-warning btn-sm me-2"
              >
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
              >
                Eliminar
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>
  );
}

export default TablaUsuarios;