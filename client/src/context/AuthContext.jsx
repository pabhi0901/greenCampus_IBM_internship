import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';
import { toast } from 'react-toastify';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [authLoading, setAuthLoading] = useState(true);

  // Load user profile if token exists
  const loadUser = useCallback(async () => {
    if (!token) {
      setAuthLoading(false);
      return;
    }

    try {
      const res = await authAPI.getProfile();
      setUser(res.data.data);
    } catch (error) {
      console.error('Failed to load user profile:', error.message);
      // If token is invalid or expired, clear auth state
      localStorage.removeItem('token');
      setToken(null);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // Login user
  const login = async (email, password) => {
    try {
      setAuthLoading(true);
      const res = await authAPI.login({ email, password });
      const { token: userToken, ...userData } = res.data.data;
      
      localStorage.setItem('token', userToken);
      setToken(userToken);
      setUser(userData);
      
      toast.success(`Welcome back, ${userData.name}!`);
      return userData;
    } catch (error) {
      toast.error(error.message || 'Login failed');
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  // Register user
  const register = async (name, email, password, role) => {
    try {
      setAuthLoading(true);
      const res = await authAPI.register({ name, email, password, role });
      const { token: userToken, ...userData } = res.data.data;
      
      localStorage.setItem('token', userToken);
      setToken(userToken);
      setUser(userData);
      
      toast.success(`Registration successful! Welcome, ${userData.name}!`);
      return userData;
    } catch (error) {
      toast.error(error.message || 'Registration failed');
      throw error;
    } finally {
      setAuthLoading(false);
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
