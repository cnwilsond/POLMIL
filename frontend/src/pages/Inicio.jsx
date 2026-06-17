import Navbar from "../components/Navbar";
import { Carousel } from "react-bootstrap"; // Usamos el carrusel de Bootstrap, asegúrate de tenerlo instalado

function Inicio() {
  return (
    <>
      {/* Menú de navegación accesible */}
      <Navbar />

      <div className="container mt-4 mb-5">

        {/* 🔹 ENCABEZADO PRINCIPAL - INFORMACIÓN BÁSICA */}
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold text-primary">Tienda Especializada POL-MIL</h1>
          <p className="text-muted fs-5">
            Control y gestión de ventas online de prendas, equipamiento y artefactos militares y policiales
          </p>
          <p className="bg-light p-3 rounded">
            <strong>Información del sistema:</strong> Plataforma oficial para el registro, administración y venta de artículos reglamentarios, 
            con inventario actualizado, control de pedidos y seguimiento de ventas en tiempo real.
          </p>
        </div>


        {/* 🔹 CARRUSEL DE IMÁGENES - PRODUCTOS DESTACADOS */}
        <div className="mb-5">
          <h3 className="text-secondary mb-3">Catálogo de Productos Destacados</h3>
          <Carousel fade>
            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow"
                src="https://vision360-s3.cdn.net.ar/s3i233/2025/06/vision360/images/02/08/80/2088017_0a0433b510c4d5bfc20e7abac60c4dfa721e049e9903c3a740c4902878c99923/lg.webp"
                alt="Prendas Militares"
                style={{height: "400px", objectFit: "cover"}}
              />
              <Carousel.Caption className="bg-dark bg-opacity-75 rounded p-2">
                <h5>Uniformes y Prendas Militares</h5>
                <p>Equipamiento reglamentario, vestimenta táctica y ropa de campaña de todas las ramas.</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow"
                src="https://domun.co/default/image-tool-lambda?new-width=500&new-height=500&new-quality=50&url-image=https%3A%2F%2Fsumerlabs.com%2Fprod%2Fcatalogue%2F81a2007691edfde0fe6560bba991b37fbef1e4f2%2Fimage1hrrtcjy619tlpx0hpr2.jpg"
                alt="Equipo Policial"
                style={{height: "400px", objectFit: "cover"}}
              />
              <Carousel.Caption className="bg-dark bg-opacity-75 rounded p-2">
                <h5>Equipamiento y Artículos Policiales</h5>
                <p>Accesorios, insignias, calzado y elementos de uso profesional autorizados.</p>
              </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
              <img
                className="d-block w-100 rounded shadow"
                src="https://www.shutterstock.com/image-photo/flag-bolivia-on-military-uniform-260nw-1524648692.jpg"
                alt="Artefactos y Accesorios"
                style={{height: "400px", objectFit: "cover"}}
              />
              <Carousel.Caption className="bg-dark bg-opacity-75 rounded p-2">
                <h5>Artefactos y Complementos</h5>
                <p>Artículos especializados, equipos de protección y herramientas reglamentarias.</p>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        </div>

 
        {/* 🔹 PANEL DE CONTROL - DATOS REALES DEL SISTEMA */}
        <h3 className="text-secondary mb-3">Resumen de Gestión y Ventas</h3>
        <div className="row g-4 mb-5">
          
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h3 className="card-title text-primary mb-2">📦 Inventario Total</h3>
                <h2 className="display-4 fw-bold text-dark">120</h2>
                <p className="card-text text-muted mt-2">
                  Total de productos registrados: uniformes, calzado, accesorios y equipamiento militar y policial.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body text-center p-4">
                <h3 className="card-title text-success mb-2">💰 Ventas Realizadas</h3>
                <h2 className="display-4 fw-bold text-dark">58</h2>
                <p className="card-text text-muted mt-2">
                  Operaciones de venta completadas este mes, control de pedidos y facturación en línea.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <h3 className="card-title text-info mb-2 text-center mt-4">👤 Usuarios y Accesos</h3>
              <h2 className="display-4 fw-bold text-dark text-center">12</h2>
              <p className="card-text text-muted mt-2 text-center p-3">
                Personal autorizado y clientes registrados con acceso al sistema de compras y administración.
              </p>
            </div>
          </div>

        </div>


        {/* 🔹 SECCIONES EXPLICATIVAS - PARTES DE LA PÁGINA */}
        <h3 className="text-secondary mb-3">Secciones Principales del Sistema</h3>
        <div className="row g-4">
          
          <div className="col-md-6">
            <div className="card p-4 border-start border-primary border-4">
              <h4 className="text-primary">📁 Gestión de Productos</h4>
              <p>
                Aquí se administra todo el catálogo: altas, bajas, modificación de precios, tallas y características. 
                Clasificación por tipo: Militar, Policial, Táctica o Accesorios. Control de stock y disponibilidad.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 border-start border-success border-4">
              <h4 className="text-success">💳 Control de Ventas</h4>
              <p>
                Registro de todas las transacciones realizadas en línea. Generación de reportes, historial de compras, 
                seguimiento de envíos y facturación. Permite ver ventas diarias, semanales o mensuales.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 border-start border-danger border-4">
              <h4 className="text-danger">🛡️ Artefactos Especiales</h4>
              <p>
                Sección exclusiva para artículos regulados y autorizados. Control estricto de inventario, 
                requisitos de venta y documentación necesaria para la entrega de equipamiento especial.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-4 border-start border-warning border-4">
              <h4 className="text-warning">⚙️ Administración y Usuarios</h4>
              <p>
                Gestión de perfiles de acceso, permisos de administrador, registro de clientes y configuración 
                general del sistema de ventas online. Seguridad y trazabilidad de todas las acciones.
              </p>
            </div>
          </div>

        </div>


        {/* 🔹 INFORMACIÓN ADICIONAL DE LA TIENDA */}
        <div className="mt-5 p-4 bg-light rounded shadow-sm">
          <h4 className="text-center text-secondary">Sobre nuestra Tienda POL-MIL</h4>
          <p className="mb-0 text-center">
            Somos proveedores autorizados de prendas y artículos reglamentarios. Nuestro sistema está diseñado para facilitar 
            la compra, el control de inventario y la distribución de productos de uso militar y policial, garantizando calidad, 
            seguridad y cumplimiento de normativas vigentes.
          </p>
        </div>

      </div>
    </>
  );
}

export default Inicio;