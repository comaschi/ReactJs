import styles from './Item.module.css';
import { useState } from "react";
import { Link } from 'react-router-dom';
import {useCart} from '../../context/CartContext';

export function Item({ id, item_name, price, stock , img_url}) {
  const [cantidad, setCantidad] = useState(1);
  const [esFavorito, setEsFavorito] = useState(false);
  const { addToCart } = useCart();



  const incrementar = () => {
    if (cantidad < stock) {
      setCantidad(cantidad + 1);
    }
  };
  const decrementar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };
  
  const handleAddToCart = () => {
    if (cantidad > 0) {
      addToCart({ id, item_name, price, stock, img_url }, cantidad);
    }
    // alert(`Agregaste ${cantidad} unidades de id ${id} - ${item_name} al carrito. es favorito ${esFavorito}`);
  };

  const marcarComoFavorito = () => {
    setEsFavorito(!esFavorito);
  };



  return (
    // <div>
    //   <h3>{item_name}</h3>
    //   <p>Precio: ${price}</p>
    //   <p>Stock disponible: {stock}</p>
    //   <button>Comprar</button>
    // </div>

    <div  className={styles.card}>
      <img src={img_url} className={styles.imagen} alt={item_name} />
      <div className={styles.cardTitle}>
                <h3>{item_name}</h3>
                <span
                    className={styles.favorito}
                    onClick={marcarComoFavorito}
                >
                    {esFavorito ? '⭐' : '☆'}
                </span>
            </div>
      <p>Precio: ${price}</p>
            <p>Stock: {stock}</p>
      
      
      {/* Cuando le boton detecta un clic (onClick), se ejecuta la función */}
      <div
        className={styles.contador}
      >
        <button onClick={decrementar}>-</button>
        <p>{cantidad}</p>
        <button onClick={incrementar}>+</button>
      </div>

      <Link to={`/Productos/${id}`} className={styles.buttonCarrito}>
        Ver Detalle
      </Link>
      <button onClick={handleAddToCart} className={styles.buttonCarrito}>
        Agregar al Carrito
      </button>
    </div>
  );
}
