import { useEffect, useState } from "react";

import { ItemList } from "../ItemList/ItemList";
import styles from "./ItemListContainer.module.css";
import { getProducts } from "../../services/productServices";
import { LoadingState } from "../Shared/LoadingState";
import { Seo } from "../Shared/Seo";

export function ItemListContainer({ Mensaje, filterOferta }) {
  const [resultado, setResultado] = useState({
    filterOferta: null,
    products: [],
    error: null,
  });

  useEffect(() => {
    let active = true;

    getProducts(filterOferta)
      .then((response) => {
        if (active) {
          setResultado({ filterOferta, products: response, error: null });
        }
      })
      .catch((loadError) => {
        if (active) {
          setResultado({
            filterOferta,
            products: [],
            error: loadError.message,
          });
        }
      })

    return () => {
      active = false;
    };
  }, [filterOferta]);

  const cargando = resultado.filterOferta !== filterOferta;
  const products = cargando ? [] : resultado.products;
  const error = cargando ? null : resultado.error;

  if (cargando) {
    return <LoadingState label="Cargando productos..." />;
  }

  if (error) {
    return <p className="error-message text-center">No se pudieron cargar los productos: {error}</p>;
  }

  return (
    <div className={`container ${styles.container}`}>
      <Seo
        title={Mensaje}
        description="Explorá productos seleccionados, descubrí ofertas y encontrá lo que necesitás."
      />
      <header className="page-heading">
        <h1>{Mensaje}</h1>
        <p>Calidad y atención para acompañar tus elecciones de todos los días.</p>
      </header>
      <ItemList productos={products} />
      {products.length === 0 && (
        <p className="text-center">Todavía no hay productos para mostrar.</p>
      )}
    </div>
  );
}
