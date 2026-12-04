import styles from "./EquipoContainer.module.css";

import { useEffect, useState } from "react";
import { EquipoList } from "../EquipoList/EquipoList";
import { LoadingState } from "../../Shared/LoadingState";

export function EquipoContainer( {mensaje }) {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setCargando(true);
        const response = await fetch("/data/equipo.json");
        if (!response.ok) {
          throw new Error("No se pudo cargar la información del equipo.");
        }
        const json = await response.json();
        setEquipo(json);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };

    fetchData();

  }, []);


  if (cargando) {
    return <LoadingState label="Cargando equipo..." />;
  }

  if (error) {
    return <p className="error-message text-center">No se pudo cargar el equipo: {error}</p>;
  }

  return (
    <div>
      <div className={styles.container}>
        <EquipoList equipo={equipo} mensaje={mensaje} />
      </div>
    </div>
  );
}

//   fetch("/data/products.json")
//     .then((respuesta) => respuesta.json())
//     .then((datos) => {
//       setProducts(datos);
//       setCargando(false);
//     })
//     .catch((error) => {
//       setError(error.message);
//     })
//     .finally(() => {
//       setCargando(false);
//     });
// }, []);
