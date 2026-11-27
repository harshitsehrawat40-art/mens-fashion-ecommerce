import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_CART_ITEMS } from '../data/products';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS);
  const [wishlistIds, setWishlistIds] = useState(['heavyweight-boxy-tee', 'oversized-wool-overcoat']);
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (entry) => entry.id === item.id && entry.meta === item.meta
      );
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id && entry.meta === item.meta
            ? { ...entry, quantity: entry.quantity + (item.quantity || 1) }
            : entry
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          meta: item.meta || 'Size: L • Obsidian',
          price: Number(item.price),
          quantity: item.quantity || 1,
          image: item.image,
        },
      ];
    });
  };

  const updateCartQty = (id, meta, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.meta === meta
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeFromCart = (id, meta) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.meta === meta))
    );
  };

  const toggleWishlist = (id) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isWishlisted = (id) => wishlistIds.includes(id);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const wishlistCount = wishlistIds.length;

  const value = {
    cartItems,
    wishlistIds,
    searchQuery,
    setSearchQuery,
    addToCart,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    cartCount,
    wishlistCount,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
