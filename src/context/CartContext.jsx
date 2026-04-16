import { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext();
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const s = localStorage.getItem("cart");
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);
  const addToCart = (item) => {
    setCart((p) => {
      const ex = p.find((c) => c.id === item.id);
      if (ex)
        return p.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      return [...p, { ...item, qty: 1 }];
    });
  };
  const removeFromCart = (id) => setCart((p) => p.filter((c) => c.id !== id));
  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCart((p) => p.map((c) => (c.id === id ? { ...c, qty } : c)));
  };
  const clearCart = () => setCart([]);
  const totalItems = cart.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cart.reduce(
    (s, c) => s + c.qty * (Number(c.price) || 0),
    0,
  );
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export const useCart = () => useContext(CartContext);