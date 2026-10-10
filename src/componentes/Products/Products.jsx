import { useEffect, useState } from "react";

export function Products() {
  const [products, setProducts] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/products.json")
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProducts(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p>Cargando productos, por favor espere...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {" "}
          {product.id} {product.item_name} - ${product.price}{" "}
        </li>
      ))}
    </ul>
  );
}
