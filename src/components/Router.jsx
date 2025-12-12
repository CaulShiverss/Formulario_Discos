import { Routes, Route, Navigate } from "react-router-dom";

import Contenedor from "./Contenedor";

import Home from "../pages/Home";
import Admin from "../pages/Admin";
import FormularioDiscos from "../pages/FormularioDiscos"


function AppRouter() {
  return (
    <Routes>
      {/* Layout principal */}
      <Route element={<Contenedor />}>
        <Route path="/" element={<Home />} />
        <Route path="/inicio" element={<Navigate to="/" />} />
        <Route path="/discos" element={<FormularioDiscos />} />
        <Route path="/admin" element={<Admin />} />
      </Route>

      {/* Página 404 */}
      <Route
        path="*"
        element={
          <Contenedor titulo="Página no encontrada">
            <p>La ruta no existe.</p>
          </Contenedor>
        }
      />
    </Routes>
  );
}
export default AppRouter;