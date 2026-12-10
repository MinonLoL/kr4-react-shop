import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';
import { calculateFinalPrice } from '../utils/productUtils';

const CART_KEY = 'compendium_cart';

const loadCart = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => entry && typeof entry.id === 'number' && entry.qty > 0);
  } catch (error) {
    console.warn('Корзина: не удалось прочитать localStorage:', error);
    return [];
  }
};

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.warn('Корзина: не удалось сохранить localStorage:', error);
    }
  }, [cartItems]);

  const addToCart = (id) => {
    const product = products.find((item) => item.id === id);
    if (!product || !product.isAvailable) return;
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { id, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((entry) => entry.id !== id));
  };

  const isInCart = (id) => cartItems.some((entry) => entry.id === id);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.qty, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, entry) => {
        const item = products.find((p) => p.id === entry.id);
        return item
          ? sum + calculateFinalPrice(item.price, item.discountPercent) * entry.qty
          : sum;
      }, 0),
    [cartItems]
  );

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        isInCart,
        addToCart,
        removeFromCart,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
