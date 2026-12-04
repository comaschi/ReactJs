import "./App.css";
import { Layout } from "./componentes/Layout/Layout";
import { ItemListContainer } from "./componentes/ItemListContainer/ItemListContainer";
import { ItemDetalle } from "./componentes/ItemDetalle/ItemDetalle";
import { Gestion } from "./componentes/Gestion/Gestion";
import { GestionCupones } from "./componentes/GestionCupones/GestionCupones";
import { EquipoContainer } from "./componentes/Equipo/EquipoContainer/EquipoContainer";
import { Login } from "./componentes/Login/Login";
import { Cart } from "./componentes/Cart/Cart";
import { Registro } from "./componentes/Registro/Registro";
import { ProtectedRoute } from "./componentes/ProtectedRoute/ProtectedRoute";
import { AccesoDenegado } from "./componentes/AccesoDenegado/AccesoDenegado";
import { Perfil } from "./componentes/Perfil/Perfil";

import { Routes, Route } from "react-router-dom";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={
            <ItemListContainer Mensaje="Nuestras Ofertas" filterOferta={true} />
          }
        />

        <Route
          path="/Productos"
          element={
            <ItemListContainer
              Mensaje="Nuestros Productos Destacados"
              filterOferta={"ALL"}
            />
          }
        />

        <Route path="/Contactos" element={<EquipoContainer />} />
        <Route path="/Productos/:id" element={<ItemDetalle />} />
        <Route
          path="/Cupones"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <GestionCupones />
            </ProtectedRoute>
          }
        />
        <Route path="/Carrito" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route
          path="/gestion"
          element={
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>
          }
        />

        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>
          }
        />
        <Route path="/acceso-denegado" element={<AccesoDenegado />} />

        <Route path="/*" element={<h1>Error 404: La página no existe.</h1>} />
      </Route>
    </Routes>
  );
}

// <Layout>
// {
/* Todo lo que pongamos acá adentro irá donde estaba {children}
      <h1>¡Bienvenidos a mi página!</h1>
      <p>Este es el contenido principal.</p>
      <ItemListContainer Mensaje="Nuestros productos destacados" />
      <FormularioContainer /> */
// }

// </Layout>
