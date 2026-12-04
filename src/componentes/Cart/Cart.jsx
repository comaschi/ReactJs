// import React  from "react";
// import { CartContext } from "../../context/CartContext";
import styles from "./Cart.module.css";
import { useCart } from "../../context/CartContext";

export const Cart = () => {
  // const { cartItems, removeFromCart } = useContext(CartContext);
  // const { cart, addToCart, clearCart, getCartQuantity, getCartTotal, removeFromCart } = useCart();
  const { cart, getCartQuantity, getCartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className={styles.cart}>
        <h2>Carrito de Compras</h2>
        <p>El carrito está vacío.</p>
      </div>
    );
  }

  console.log("Carrito de compras:", cart);
  
  return (
    <div>
      <h1>Carrito de Compras</h1>
      {cart.map((item) => (
        <div key={item.id}>
          <h4>{item.item_name}</h4>
          <p>Cantidad: ${getCartQuantity()}</p>
          <p>Precio unitario: ${item.price}</p>
          <p>Subtotal: ${item.price * item.quantity}</p>
        </div>
      ))}
      <hr />
      <h3>Total a pagar: ${getCartTotal()}</h3>
      <button onClick={clearCart}>Vaciar Carrito</button>
    </div>
  );
};
