import { createContext, useContext, useState, useEffect } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const res = await API.post('/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      const userData = { 
        id: res.data.userId, 
        username: res.data.username, 
        role: res.data.role 
      };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const signup = async (data) => {
    try {
      const res = await API.post('/auth/signup', data);
      localStorage.setItem('token', res.data.token);
      const userData = { 
        id: res.data.userId, 
        username: res.data.username, 
        role: res.data.role 
      };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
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