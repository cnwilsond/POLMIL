import { useState } from "react";

function FormProducto({ onGuardar }) {
  const [producto, setProducto] = useState({
    nombre: "",
    categoria: "",
    precio: "",
    stock: ""
  });

  const handleChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onGuardar(producto);

    setProducto({
      nombre: "",
      categoria: "",
      precio: "",
      stock: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="nombre"
        placeholder="Nombre Producto"
        value={producto.nombre}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />

      <input
        type="text"
        name="categoria"
        placeholder="Categoría"
        value={producto.categoria}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />

      <input
        type="number"
        name="precio"
        placeholder="Precio"
        value={producto.precio}
        onChange={handleChange}
        className="form-control mb-2"
        required
      />

      <input
        type="number"
        name="stock"
        placeholder="Stock"
        value={producto.stock}
        onChange={handleChange}
        className="form-control mb-3"
        required
      />

      <button className="btn btn-success">
        Guardar Producto
      </button>

    </form>
  );
}

export default FormProducto;