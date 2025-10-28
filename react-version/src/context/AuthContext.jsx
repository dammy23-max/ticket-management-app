import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('ticketapp_session');
    if (token) {
      try {
        const userData = JSON.parse(token);
        setIsAuthenticated(true);
        setUser({ email: userData.email });
      } catch (error) {
        // If token is invalid, clear it
        localStorage.removeItem('ticketapp_session');
        setIsAuthenticated(false);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const userData = { email, token: 'mock-jwt-token' };
          localStorage.setItem('ticketapp_session', JSON.stringify(userData));
          setIsAuthenticated(true);
          setUser({ email });
          resolve(userData);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  };

  const signup = (email, password, confirmPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && password === confirmPassword) {
          const userData = { email, token: 'mock-jwt-token' };
          localStorage.setItem('ticketapp_session', JSON.stringify(userData));
          setIsAuthenticated(true);
          setUser({ email });
          resolve(userData);
        } else {
          reject(new Error('Registration failed'));
        }
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('ticketapp_session');
    localStorage.removeItem('ticketapp_tickets'); // Clear tickets too
    setIsAuthenticated(false);
    setUser(null);
  };

  const value = {
    isAuthenticated,
    user,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};