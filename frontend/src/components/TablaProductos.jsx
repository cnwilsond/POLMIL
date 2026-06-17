function TablaProductos({
  productos,
  eliminarProducto
}) {

  return (
    <table className="table table-striped">

      <thead>
        <tr>
          <th>ID</th>
          <th>Producto</th>
          <th>Categoría</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>

        {productos.map((p) => (

          <tr key={p.id}>

            <td>{p.id}</td>
            <td>{p.nombre}</td>
            <td>{p.categoria}</td>
            <td>{p.precio}</td>
            <td>{p.stock}</td>

            <td>
              {p.activo
                ? "Activo"
                : "Inactivo"}
            </td>

            <td>

              <button
                className="btn btn-primary btn-sm me-2"
              >
                Editar
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() =>
                  eliminarProducto(p.id)
                }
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

export default TablaProductos;