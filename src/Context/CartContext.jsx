// Context/CartContext.js
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { cartService } from "../services/apiService";
import { withInFlightGuard, cartAddKey, cartRemoveKey } from "../utils/inFlightGuard";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCartItems([]);
      return;
    }

    setLoading(true);
    try {
      const res = await cartService.getCart();
      setCartItems(res.cart.items || []);
    } catch (err) {
      console.error("Cart fetch error:", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearCartState = useCallback(() => {
    setCartItems([]);
  }, []);

  const syncCartWithAuth = useCallback(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchCart();
    } else {
      clearCartState();
    }
  }, [fetchCart, clearCartState]);

  useEffect(() => {
    syncCartWithAuth();

    const handleStorageChange = (e) => {
      if (e.key === "token" || e.key === "userData") {
        syncCartWithAuth();
      }
    };

    const handleAuthStatusChange = () => {
      syncCartWithAuth();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("authStatusChange", handleAuthStatusChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("authStatusChange", handleAuthStatusChange);
    };
  }, [syncCartWithAuth]);

  const addToCart = useCallback(async (item) => {
    const key = cartAddKey(item);
    const { skipped } = await withInFlightGuard(key, async () => {
      try {
        const payload = {
          product: item.product || item.id,
          quantity: item.quantity || item.count || 1,
          selectedColor: item.selectedColor,
          selectedSize: item.selectedSize,
        };
        if (!payload.product) {
          console.error("No product ID provided to addToCart");
          return;
        }
        await cartService.addToCart(payload);
        await fetchCart();
      } catch {
        // Error is already handled by the service
      }
    });
    return { skipped };
  }, [fetchCart]);

  const removeFromCart = useCallback(async (itemId) => {
    const { skipped } = await withInFlightGuard(cartRemoveKey(itemId), async () => {
      try {
        await cartService.removeFromCart(itemId);
        await fetchCart();
      } catch {
        // Error is already handled by the service
      }
    });
    return { skipped };
  }, [fetchCart]);

  const clearCart = useCallback(async () => {
    try {
      await cartService.clearCart();
      await fetchCart();
    } catch {
      // Error is already handled by the service
    }
  }, [fetchCart]);

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      clearCart,
      loading,
    }),
    [cartItems, addToCart, removeFromCart, clearCart, loading]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
