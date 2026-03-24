import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('customer_token');
    const ud = localStorage.getItem('customer_user');
    if (token && ud) setUser(JSON.parse(ud));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { access, refresh, customer } = res.data;
    localStorage.setItem('customer_token', access);
    localStorage.setItem('customer_refresh', refresh);
    localStorage.setItem('customer_user', JSON.stringify(customer));
    setUser(customer);
    return customer;
  };

  const register = async (data) => {
    const res = await authAPI.register(data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('customer_token');
    localStorage.removeItem('customer_refresh');
    localStorage.removeItem('customer_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
