import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("eatopiaCart")) || [];
    } catch {
      return [];
    }
  });
  const [orderType, setOrderType] = useState("Dine-In");

  useEffect(() => {
    localStorage.setItem("eatopiaCart", JSON.stringify(cartItems));
  }, [cartItems]);

  // 🛒 Add items to cart
  const addToCart = (dish, quantity) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === dish.id);

      if (existingItem) {
        // ✅ Update quantity if already in cart
        return prevCart.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // ✅ Add new item
        return [...prevCart, { ...dish, quantity }];
      }
    });
  };

  // ❌ Remove item from cart
  const removeFromCart = (id) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // ❌ Clear cart
  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, clearCart, orderType, setOrderType }}
    >
      {children}
    </CartContext.Provider>
  );
}
