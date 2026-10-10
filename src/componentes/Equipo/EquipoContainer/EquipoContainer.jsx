import styles from "./EquipoContainer.module.css";

import { useEffect, useState } from "react";
import { EquipoList } from "../EquipoList/EquipoList";

export function EquipoContainer( {mensaje }) {
  const [equipo, setEquipo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setCargando(true);
        const response = await fetch("/data/equipo.json");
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
    return <p>Cargando Equipo, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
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
