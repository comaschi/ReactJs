import { useEffect, useState } from "react";

import { ItemList } from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";

export function ItemListContainerJson({ Mensaje, filterFavorite }) {
  //   const productos = [
  //     { id: "1234", nombre: "Notebook Pro", precio: 12000, stock: 15 },
  //     { id: "2344", nombre: "Monitor Curvo", precio: 450000, stock: 25 },
  //     { id: "2545", nombre: "Teclado Mecánico", precio: 15000, stock: 50 },
  //   ];
  //   return (
  //     <div>
  //       <h2 className={styles.subtitulo}>{Mensaje}</h2>
  //       <div className={styles.productos}>
  //         <ItemList productos={productos} />
  //       </div>
  //     </div>
  //   );

  const [products, setProducts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/products.json")
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        console.log(datos.filter((item) => item.favorite === filterFavorite));
        console.log(filterFavorite);

        const filteredProducts = datos.filter((item) => {
          return (
            item.favorite === filterFavorite ||
            filterFavorite === "ALL"  ||
            !filterFavorite
          );
        });

        setProducts(filteredProducts);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
 });

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    console.log(filterFavorite),
    (
      <div>
        <h2 className={styles.subtitulo}>{Mensaje}</h2>
        <div className={styles.container}>
          <ItemList productos={products} />
        </div>
      </div>
    )
  );
}
