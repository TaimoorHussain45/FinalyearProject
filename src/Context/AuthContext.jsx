/**
 * AuthContext - Centralized Authentication State Management
 * Handles user authentication, login, logout, and profile management
 * Separate from CartContext for clean separation of concerns
 */

import React, { createContext, useState, useCallback, useEffect } from 'react';
import { authService } from '../services/apiService';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Authentication State
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Check if user is authenticated on mount
   */
  useEffect(() => {
    checkAuthStatus();
  }, []);

  /**
   * Check if token exists and is valid
   */
  const checkAuthStatus = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('userData');

      if (token && userData) {
        try {
          const parsedUserData = JSON.parse(userData);
          
          // Verify token with backend
          try {
            const response = await authService.getProfile();
            setUser(response.user);
            setIsAuthenticated(true);
            setError(null);
          } catch (apiError) {
            // Token invalid or expired
            localStorage.removeItem('token');
            localStorage.removeItem('userData');
            localStorage.removeItem('userRole');
            setUser(null);
            setIsAuthenticated(false);
            setError('Session expired. Please login again.');
          }
        } catch (parseError) {
          localStorage.removeItem('userData');
          localStorage.removeItem('token');
          localStorage.removeItem('userRole');
          setUser(null);
          setIsAuthenticated(false);
        }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Login user with email and password
   */
  const login = useCallback(async (credentials) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.login(credentials);

      // Store authentication data
      localStorage.setItem('token', response.token);
      localStorage.setItem('userData', JSON.stringify(response.user));
      localStorage.setItem('userRole', response.user.role);

      setUser(response.user);
      setIsAuthenticated(true);

      // Dispatch custom event for other tabs/windows
      window.dispatchEvent(new Event('authStatusChange'));

      return response;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Register new user
   */
  const register = useCallback(async (userData) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.register({
        ...userData,
        role: 'user', // Always register as regular user
      });

      return response;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Clear auth data
      localStorage.removeItem('token');
      localStorage.removeItem('userData');
      localStorage.removeItem('userRole');
      
      setUser(null);
      setIsAuthenticated(false);
      setError(null);

      // Dispatch custom event for other tabs/windows
      window.dispatchEvent(new Event('authStatusChange'));

      return true;
    } catch (err) {
      console.error('Logout error:', err);
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Update user profile
   */
  const updateProfile = useCallback(async (profileData) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.updateProfile(profileData);

      // Update stored user data
      localStorage.setItem('userData', JSON.stringify(response.user));
      setUser(response.user);

      return response;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Profile update failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Request password reset
   */
  const requestPasswordReset = useCallback(async (email) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.forgotPassword(email);
      return response;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Password reset request failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Reset password with token
   */
  const resetPassword = useCallback(async (token, password) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.resetPassword(token, password);
      return response;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Password reset failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Check if user has specific role
   */
  const hasRole = useCallback((role) => {
    return user?.role === role;
  }, [user]);

  /**
   * Check if user is admin
   */
  const isAdmin = useCallback(() => {
    return user?.role === 'admin';
  }, [user]);

  // Context value
  const value = {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,

    // Methods
    login,
    logout,
    register,
    updateProfile,
    checkAuthStatus,
    requestPasswordReset,
    resetPassword,
    
    // Helpers
    hasRole,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use AuthContext
 */
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
