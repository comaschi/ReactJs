import styles from "./ListadoProductos.module.css";

export function ListadoProductos({ productos, onEditar , onEliminar }) {
  if (!productos || productos.length === 0) {
    return <p>No hay productos disponibles.</p>;
  }

  return (
    <ul className={styles.lista}>
      {productos.map((prod) => (
        <li key={prod.id} className={styles.item}>
          <div className={styles.info}>
            <span> {prod.item_name} </span>
            <span> $ {prod.price} </span>
            <span> {prod.category} </span>
            <span> Stock: {prod.stock} </span>
            <span> {prod.description} </span>
            <span> Oferta: {prod.oferta ? "Sí" : "No"} </span>
          </div>
          <div className={styles.acciones}>
            <button type="button" onClick={() => onEditar(prod)}>
              Editar
            </button>
            <button
              type="button"
              className={styles.eliminar}
              onClick={() => onEliminar(prod.id)}
            >
              Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
