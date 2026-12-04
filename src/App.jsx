import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./componentes/Layout/Layout";
import { LoadingState } from "./componentes/Shared/LoadingState";
import { ProtectedRoute } from "./componentes/ProtectedRoute/ProtectedRoute";

const ItemListContainer = lazy(() =>
  import("./componentes/ItemListContainer/ItemListContainer").then((module) => ({
    default: module.ItemListContainer,
  })),
);
const ItemDetalle = lazy(() =>
  import("./componentes/ItemDetalle/ItemDetalle").then((module) => ({
    default: module.ItemDetalle,
  })),
);
const Gestion = lazy(() =>
  import("./componentes/Gestion/Gestion").then((module) => ({
    default: module.Gestion,
  })),
);
const GestionCupones = lazy(() =>
  import("./componentes/GestionCupones/GestionCupones").then((module) => ({
    default: module.GestionCupones,
  })),
);
const EquipoContainer = lazy(() =>
  import("./componentes/Equipo/EquipoContainer/EquipoContainer").then(
    (module) => ({ default: module.EquipoContainer }),
  ),
);
const Login = lazy(() =>
  import("./componentes/Login/Login").then((module) => ({
    default: module.Login,
  })),
);
const Registro = lazy(() =>
  import("./componentes/Registro/Registro").then((module) => ({
    default: module.Registro,
  })),
);
const Cart = lazy(() =>
  import("./componentes/Cart/Cart").then((module) => ({ default: module.Cart })),
);
const Perfil = lazy(() =>
  import("./componentes/Perfil/Perfil").then((module) => ({
    default: module.Perfil,
  })),
);
const AccesoDenegado = lazy(() =>
  import("./componentes/AccesoDenegado/AccesoDenegado").then((module) => ({
    default: module.AccesoDenegado,
  })),
);

const withLoading = (page) => (
  <Suspense fallback={<LoadingState label="Cargando sección..." />}>
    {page}
  </Suspense>
);

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          path="/"
          element={withLoading(
            <ItemListContainer Mensaje="Ofertas destacadas" filterOferta />,
          )}
        />
        <Route
          path="/Productos"
          element={withLoading(
            <ItemListContainer
              Mensaje="Productos destacados"
              filterOferta="ALL"
            />,
          )}
        />
        <Route
          path="/Contactos"
          element={withLoading(<EquipoContainer mensaje="Conocé al equipo" />)}
        />
        <Route
          path="/Productos/:id"
          element={withLoading(<ItemDetalle />)}
        />
        <Route
          path="/Cupones"
          element={withLoading(
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <GestionCupones />
            </ProtectedRoute>,
          )}
        />
        <Route path="/Carrito" element={withLoading(<Cart />)} />
        <Route path="/login" element={withLoading(<Login />)} />
        <Route path="/registro" element={withLoading(<Registro />)} />
        <Route
          path="/gestion"
          element={withLoading(
            <ProtectedRoute rolesPermitidos={["admin"]}>
              <Gestion />
            </ProtectedRoute>,
          )}
        />
        <Route
          path="/perfil"
          element={withLoading(
            <ProtectedRoute>
              <Perfil />
            </ProtectedRoute>,
          )}
        />
        <Route
          path="/acceso-denegado"
          element={withLoading(<AccesoDenegado />)}
        />
        <Route
          path="/*"
          element={<h1 className="text-center">Error 404: Página inexistente</h1>}
        />
      </Route>
    </Routes>
  );
}
