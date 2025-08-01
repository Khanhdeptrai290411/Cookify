import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in on app start
    const currentUser = AuthService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await AuthService.login(credentials);
      if (response.token) {
        setUser(response.user);
        return { success: true, data: response };
      }
      return { success: false, message: response.message || 'Login failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Login failed' };
    }
  };

  const register = async (userData) => {
    try {
      const response = await AuthService.register(userData);
      if (response.token) {
        setUser(response.user);
        return { success: true, data: response };
      }
      return { success: false, message: response.message || 'Registration failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Registration failed' };
    }
  };

  const logout = async () => {
    try {
      await AuthService.logout();
      setUser(null);
      return { success: true };
    } catch (error) {
      // Even if logout API fails, clear local state
      AuthService.logout();
      setUser(null);
      return { success: true };
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await AuthService.updateProfile(profileData);
      if (response.success) {
        // Update user state if needed
        return { success: true, data: response.data };
      }
      return { success: false, message: response.message || 'Update failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Update failed' };
    }
  };

  const updateUser = async (userData) => {
    try {
      const response = await AuthService.updateUser(userData);
      if (response.user) {
        setUser(response.user);
        return { success: true, data: response };
      }
      return { success: false, message: response.message || 'Update failed' };
    } catch (error) {
      return { success: false, message: error.message || 'Update failed' };
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    updateUser,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 