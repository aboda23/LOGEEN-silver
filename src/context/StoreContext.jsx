import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const StoreContext = createContext(null);

const CART_KEY = 'logeen_silver_cart_v1';
const WISHLIST_KEY = 'logeen_silver_wishlist_v1';
const ORDERS_KEY = 'logeen_silver_orders_v1';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readStorage(WISHLIST_KEY, []));
  const [orders, setOrders] = useState(() => readStorage(ORDERS_KEY, []));
  const [toast, setToast] = useState(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const showToast = useCallback((message, subtext = '') => {
    setToast({ id: Date.now(), message, subtext });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const addToCart = useCallback(
    (item) => {
      const cartItemId =
        item.cartItemId ||
        `${item.id}__${item.finish || 'Polished 925 Silver'}__${item.chainLength || '45 cm (Classic)'}__${item.chainStyle || 'Fine Cable'}__${item.customText || ''}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.cartItemId === cartItemId);
        if (existing) {
          return prev.map((i) =>
            i.cartItemId === cartItemId
              ? { ...i, quantity: i.quantity + (item.quantity || 1) }
              : i
          );
        }
        return [
          ...prev,
          {
            ...item,
            cartItemId,
            quantity: item.quantity || 1,
          },
        ];
      });
      showToast('Added to Shopping Bag', item.name);
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback(
    (cartItemId) => {
      setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
      showToast('Removed from Shopping Bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          showToast('Removed from Wishlist', product.name);
          return prev.filter((p) => p.id !== product.id);
        }
        showToast('Saved to Wishlist', product.name);
        return [...prev, product];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId) => wishlist.some((p) => p.id === productId),
    [wishlist]
  );

  const placeOrder = useCallback(
    (orderDetails) => {
      const order = {
        orderNumber: `LG-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        ...orderDetails,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    []
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        placeOrder,
        toast,
        showToast,
        quickViewProduct,
        setQuickViewProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
