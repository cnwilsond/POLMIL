import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../services/api";

function Ventas() {

  const [usuarios, setUsuarios] = useState([]);

  const [ventas, setVentas] = useState([]);

  const [venta, setVenta] = useState({
    cliente: "",
    fecha: "",
    total: "",
    detalle: ""
  });

  useEffect(() => {

    cargarUsuarios();

  }, []);

  const cargarUsuarios = async () => {

    try {

      const res =
      await api.get("/usuarios");

      setUsuarios(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setVenta({

      ...venta,

      [e.target.name]:
      e.target.value

    });

  };

  const agregarVenta = () => {

    if (
      venta.cliente === "" ||
      venta.fecha === "" ||
      venta.total === "" ||
      venta.detalle === ""
    ) {

      alert("Complete todos los campos");

      return;

    }

    const nuevaVenta = {

      id: ventas.length + 1,

      cliente: venta.cliente,

      fecha: venta.fecha,

      total: venta.total,

      detalle: venta.detalle

    };

    setVentas([
      ...ventas,
      nuevaVenta
    ]);

    setVenta({
      cliente: "",
      fecha: "",
      total: "",
      detalle: ""
    });

  };

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <h2 className="display-6 fw-bold text-warning">
          Registro de Ventas
        </h2>

        {/* FORMULARIO */}

        <div className="card p-3 mb-4 shadow">

          <div className="row">

            <div className="col-md-3">

              <label>
                Cliente
              </label>

              <select
                className="form-select"
                name="cliente"
                value={venta.cliente}
                onChange={handleChange}
              >

                <option value="">
                  Seleccione Cliente
                </option>

                {usuarios.map((u) => (

                  <option
                    key={u.id}
                    value={u.nombre}
                  >
                    {u.nombre}
                  </option>

                ))}

              </select>

            </div>

            <div className="col-md-3">

              <label>
                Fecha
              </label>

              <input
                type="date"
                className="form-control"
                name="fecha"
                value={venta.fecha}
                onChange={handleChange}
              />

            </div>

            <div className="col-md-3">

              <label>
                Total Bs.
              </label>

              <input
                type="number"
                className="form-control"
                name="total"
                value={venta.total}
                onChange={handleChange}
              />

            </div>

          </div>

          <div className="mt-3">

            <label>
              Detalle de Compra
            </label>

            <textarea
              className="form-control"
              rows="3"
              name="detalle"
              placeholder="Ej: Uniforme táctico x1, Borceguíes x1"
              value={venta.detalle}
              onChange={handleChange}
            />

          </div>

          <button
            className="btn btn-success mt-3"
            onClick={agregarVenta}
          >
            Nueva Venta
          </button>

        </div>

        {/* TABLA */}

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Total</th>
              <th>Detalle</th>

            </tr>

          </thead>

          <tbody>

            {ventas.map((venta) => (

              <tr key={venta.id}>

                <td>{venta.id}</td>

                <td>{venta.cliente}</td>

                <td>{venta.fecha}</td>

                <td>
                  Bs. {venta.total}
                </td>

                <td>
                  {venta.detalle}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default Ventas;