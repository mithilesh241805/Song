// frontend/context/authContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, setAuthToken, clearAuth, getAuthToken } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedToken = getAuthToken();
    if (storedToken) {
      setToken(storedToken);
      verifyToken(storedToken);
    } else {
      setLoading(false);
    }
  }, []);

  const verifyToken = async (tokenToVerify) => {
    try {
      const response = await authAPI.verifyToken();
      if (response.data.success) {
        setToken(tokenToVerify);
        setLoading(false);
      }
    } catch (err) {
      clearAuth();
      setToken(null);
      setUser(null);
      setLoading(false);
    }
  };

  const register = async (username, email, password, confirmPassword) => {
    try {
      setError(null);
      const response = await authAPI.register({
        username,
        email,
        password,
        confirmPassword
      });

      const { user: userData, token: newToken } = response.data;
      setAuthToken(newToken);
      setToken(newToken);
      setUser(userData);
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed';
      setError(errorMsg);
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const response = await authAPI.login({ email, password });

      const { user: userData, token: newToken } = response.data;
      setAuthToken(newToken);
      setToken(newToken);
      setUser(userData);
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed';
      setError(errorMsg);
      throw err;
    }
  };

  const logout = () => {
    clearAuth();
    setToken(null);
    setUser(null);
    setError(null);
  };

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!token,
    register,
    login,
    logout,
    setError
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
