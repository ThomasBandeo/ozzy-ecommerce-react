import { createContext, useContext, useState } from 'react';
import { 
  getCart,
  saveCart,
  addProductToCart,
  incrementarCantidad,
  disminuirCantidad,
  eliminarProducto
} from '../services/cartService';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => getCart());

  function addToCart(product) {
    const updatedCart = addProductToCart(cart, product);
    setCart(updatedCart);
    saveCart(updatedCart);
  }

  function increaseQuantity(productId, size) {
    const updatedCart = incrementarCantidad(cart, productId, size);
    setCart(updatedCart);
    saveCart(updatedCart);
  }

  function decreaseQuantity(productId, size) {
    const updatedCart = disminuirCantidad(cart, productId, size);
    setCart(updatedCart);
    saveCart(updatedCart);
  }

  function removeFromCart(productId, size) {
    const updatedCart = eliminarProducto(cart, productId, size);
    setCart(updatedCart);
    saveCart(updatedCart);
  }

  function clearCart() {
    setCart([]);
    saveCart([]);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}