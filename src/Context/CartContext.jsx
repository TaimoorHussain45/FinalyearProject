// Context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const storedItems = localStorage.getItem("cartItems");
    return storedItems ? JSON.parse(storedItems) : [];
  });
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);

  const userProfile = async () => {
    try {
      const response = await fetch(BASE_URL + Routes.LOGIN, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          " Authorization": `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching user profile:", error.message);
    }
  };
  useEffect(() => {
    // Only fetch if there's a token (user is logged in)
    if (localStorage.getItem("token")) {
      userProfile();
    }
  }, []);

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart to localStorage when cartItems change
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (newItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.id === newItem.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedSize === newItem.selectedSize
      );
      return existingItem
        ? prev.map((item) =>
            item.id === newItem.id &&
            item.selectedColor === newItem.selectedColor &&
            item.selectedSize === newItem.selectedSize
              ? { ...item, count: item.count + newItem.count }
              : item
          )
        : [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId, selectedColor, selectedSize) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === itemId &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize
          )
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cartItems");
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        isCartOpen,
        toggleCart: () => setIsCartOpen(!isCartOpen),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
