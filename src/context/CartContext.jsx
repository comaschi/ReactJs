/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

// COntexto para el carrito de compras
const CartContext = createContext();

// Consumer

export const useCart = () => {
  // Hook personalizado para acceder al contexto del carrito
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }

  return context;
};

// provider
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    const itemInCart = cart.find((item) => item.id === product.id);
    // const product = { id: productId, quantity }; // Aquí deberías obtener el producto real según tu lógica
    console.log(`Agregando al carrito: ${product.item_name} (ID: ${product.id}) - Cantidad: ${quantity}`);
    if (itemInCart) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      );
      setCart(updatedCart);
    } else {
      setCart((prevCart) => [...prevCart, { ...product, quantity }]);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartQuantity = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };



  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, getCartQuantity, getCartTotal, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};
