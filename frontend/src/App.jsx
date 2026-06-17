import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Registro from "./pages/Registro";

import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import Ventas from "./pages/Ventas";
import Usuarios from "./pages/Usuarios";
import Reportes from "./pages/Reportes";
import Estadisticas from "./pages/Estadisticas";

function App() {

 return (

  <BrowserRouter>

   <Routes>

    <Route
     path="/"
     element={<Login />}
    />

    <Route
     path="/registro"
     element={<Registro />}
    />

    <Route
     path="/inicio"
     element={<Inicio />}
    />

    <Route
     path="/productos"
     element={<Productos />}
    />

    <Route
     path="/ventas"
     element={<Ventas />}
    />

    <Route
     path="/usuarios"
     element={<Usuarios />}
    />

    <Route
     path="/reportes"
     element={<Reportes />}
    />

    <Route
     path="/estadisticas"
     element={<Estadisticas />}
    />

   </Routes>

  </BrowserRouter>

 );

}

export default App;