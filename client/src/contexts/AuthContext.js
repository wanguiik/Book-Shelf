import React, { createContext, useState, useContext, useEffect } from 'react';
import { login, register, logout } from '../services/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // In a real app, you'd validate the token with the backend
      // For simplicity, we'll just check if token exists
      setCurrentUser({ id: localStorage.getItem('userId'), username: localStorage.getItem('username') });
    }
    setLoading(false);
  }, []);

  const handleLogin = async (credentials) => {
    try {
      setError('');
      const response = await login(credentials);
      if (response.data.message === 'Log in Successful') {
        setCurrentUser({ id: response.data.user_id, username: credentials.username });
        localStorage.setItem('token', 'dummy-token'); // In real app, use actual token
        localStorage.setItem('userId', response.data.user_id);
        localStorage.setItem('username', credentials.username);
        return true;
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
      return false;
    }
  };

  const handleRegister = async (userData) => {
    try {
      setError('');
      const response = await register(userData);
      if (response.data.message === 'User created Successfully') {
        return true;
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setCurrentUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('userId');
      localStorage.removeItem('username');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const value = {
    currentUser,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    error,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}