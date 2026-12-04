import styles from "./ItemDetalle.module.css";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export function ItemDetalle() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/data/products.json");
        if (!response.ok) {
          throw new Error("No se pudieron cargar los productos.");
        }
        const datos = await response.json();
        const item = datos.find((item) => String(item.id) === id);
        if (!item) {
          throw new Error("No se encontró el producto solicitado.");
        }
        setProduct(item);
      } catch (error) {
        setError(error.message);
      } finally {
        setCargando(false);
      }
    };

    fetchProducts();
  }, [id]);

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!product) {
    return <p>No se encontró el producto solicitado.</p>;
  }

  return (
    <div className={styles.itemDetalle}>
      <div className={styles.card}>
        <img
          src={product.img_url}
          className={styles.imagen}
          alt={product.item_name}
        />
        <div className={styles.cardTitle}>
          <h3>{product.item_name}</h3>
        </div>
        <h4>Detalle del Producto</h4>
        <p>{product.description}</p>
        <p>Precio: ${product.price}</p>
        <p>Stock: {product.stock}</p>
        <Link to={`/Productos`} className={styles.buttonVolver}>
          Volver a Productos
        </Link>
      </div>
    </div>
  );
}
