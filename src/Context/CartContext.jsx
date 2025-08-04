// Context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { cartService } from "../services/apiService";
import axios from "axios";
import { BASE_URL, Routes } from "../constant/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);

  // Check authentication status
  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    setIsAuthenticated(!!token);
    setUserRole(role);
    return !!token;
  };

  // Fetch cart from backend
  const fetchCart = async () => {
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
      // Error is already handled by the service
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user profile from backend
  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUserProfile(null);
        setIsAuthenticated(false);
        return;
      }
      console.log("Fetching user profile with token:", !!token);
      const res = await axios.get(`${BASE_URL}${Routes.USERPROFILE}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Profile fetch successful:", res.data);
      setUserProfile({
        name: res.data.user.username,
        email: res.data.user.email,
        avatar: res.data.user.profileImage,
        role: res.data.user.role,
      });
      setIsAuthenticated(true);
      setUserRole(res.data.user.role);
    } catch (err) {
      console.error("Profile fetch error:", err);
      // Don't clear token immediately on profile fetch failure
      // Only clear token if it's a 401 error (unauthorized)
      if (err.response?.status === 401) {
        console.log("401 error - clearing token");
        setUserProfile(null);
        setIsAuthenticated(false);
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        // Dispatch auth change event to notify other components
        window.dispatchEvent(new Event('authChange'));
      }
      // For other errors, keep the token but don't set profile
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setUserProfile(null);
    setIsAuthenticated(false);
    setUserRole(null);
    setCartItems([]);
    // Dispatch auth change event
    window.dispatchEvent(new Event('authChange'));
  };

  // Refresh authentication state
  const refreshAuth = () => {
    checkAuthStatus();
    fetchUserProfile();
    const token = localStorage.getItem("token");
    if (token) {
      fetchCart();
    }
  };

  // Add or update item in cart
  const addToCart = async (item) => {
    try {
      // Ensure payload matches backend: { product, quantity, selectedColor, selectedSize }
      const payload = {
        product: item.product || item.id, // fallback to id if product is not present
        quantity: item.quantity || item.count || 1,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
      };
      if (!payload.product) {
        console.error("No product ID provided to addToCart");
        return;
      }
      await cartService.addToCart(payload);
      fetchCart();
    } catch (err) {
      // Error is already handled by the service
    }
  };

  // Remove item from cart
  const removeFromCart = async (itemId) => {
    try {
      await cartService.removeFromCart(itemId);
      fetchCart();
    } catch (err) {
      // Error is already handled by the service
    }
  };

  // Clear cart
  const clearCart = async () => {
    try {
      await cartService.clearCart();
      fetchCart();
    } catch (err) {
      // Error is already handled by the service
    }
  };

  // Single useEffect to handle all authentication state management
  useEffect(() => {
    const initializeAuth = () => {
      const token = localStorage.getItem("token");
      const role = localStorage.getItem("userRole");
      
      console.log("Initializing auth with token:", !!token, "role:", role);
      
      if (token) {
        setIsAuthenticated(true);
        setUserRole(role);
        fetchUserProfile();
        fetchCart();
      } else {
        setIsAuthenticated(false);
        setUserProfile(null);
        setUserRole(null);
        setCartItems([]);
      }
    };

    // Handle storage changes (when token is added/removed)
    const handleStorageChange = (e) => {
      if (e.key === 'token') {
        if (e.newValue) {
          setIsAuthenticated(true);
          fetchUserProfile();
          fetchCart();
        } else {
          setUserProfile(null);
          setIsAuthenticated(false);
          setCartItems([]);
        }
      }
    };

    // Handle custom auth change events
    const handleAuthChange = () => {
      const token = localStorage.getItem('token');
      if (token) {
        setIsAuthenticated(true);
        fetchUserProfile();
        fetchCart();
      } else {
        setIsAuthenticated(false);
        setUserProfile(null);
        setCartItems([]);
      }
    };

    // Initialize auth state
    initializeAuth();

    // Add event listeners
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('authChange', handleAuthChange);

    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        loading,
        userProfile,
        isAuthenticated,
        userRole,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
