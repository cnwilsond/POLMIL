import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { CardText } from "react-bootstrap";

function Productos() {

  const [productos, setProductos] = useState([]);

  const [formulario, setFormulario] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    stock: ""
  });

  const [idEditar, setIdEditar] = useState(null);

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    const res = await api.get("/productos");
    setProductos(res.data);
  };

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const guardar = async () => {

    if (idEditar) {

      await api.put(
        `/productos/${idEditar}`,
        formulario
      );

    } else {

      await api.post(
        "/productos",
        formulario
      );

    }

    limpiar();
    obtenerProductos();
  };

  const editar = (producto) => {
    setFormulario(producto);
    setIdEditar(producto.id);
  };

  const eliminar = async (id) => {

    if (window.confirm("¿Eliminar producto?")) {

      await api.delete(`/productos/${id}`);

      obtenerProductos();

    }
  };

  const limpiar = () => {

    setFormulario({
      nombre: "",
      categoria: "",
      precio: "",
      stock: ""
    });

    setIdEditar(null);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="display-6 fw-bold text-warning">
          CRUD Productos</h2>

        <div className="card p-3 mb-4">

          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            className="form-control mb-2"
            value={formulario.nombre}
            onChange={handleChange}
          />

          <input
            type="text"
            name="categoria"
            placeholder="Categoría"
            className="form-control mb-2"
            value={formulario.categoria}
            onChange={handleChange}
          />

          <input
            type="number"
            name="precio"
            placeholder="Precio"
            className="form-control mb-2"
            value={formulario.precio}
            onChange={handleChange}
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            className="form-control mb-2"
            value={formulario.stock}
            onChange={handleChange}
          />

          <button
            className={`btn ${idEditar ? "btn-warning" : "btn-success"}`}
            onClick={guardar}
          >
            {idEditar ? "Actualizar" : "Guardar"}
          </button>

        </div>

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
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

                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => editar(p)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => eliminar(p.id)}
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

export default Productos;