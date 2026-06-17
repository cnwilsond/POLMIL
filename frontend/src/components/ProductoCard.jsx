function ProductoCard({ producto }) {
  return (
    <div className="card">

      <img
        src={producto.imagen}
        alt={producto.nombre}
        width="100%"
      />

      <div className="card-body">

        <h5>{producto.nombre}</h5>

        <p>
          Bs. {producto.precio}
        </p>

        <button className="btn btn-success">
          Agregar al carrito
        </button>

      </div>

    </div>
  );
}

export default ProductoCard;