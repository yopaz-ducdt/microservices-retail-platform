import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const { user } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!user) { setCart(null); return; }
    try {
      const res = await cartAPI.get();
      setCart(res.data);
    } catch { setCart(null); }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (product, type) => {
    await cartAPI.addItem({
      product_id: product.id,
      product_type: type,
      product_name: product.name,
      product_price: product.price,
      quantity: 1,
    });
    fetchCart();
  };

  const updateItem = async (id, qty) => { await cartAPI.updateItem(id, qty); fetchCart(); };
  const removeItem = async (id) => { await cartAPI.removeItem(id); fetchCart(); };
  const clearCart = async () => { await cartAPI.clear(); fetchCart(); };

  return (
    <CartContext.Provider value={{ cart, fetchCart, addToCart, updateItem, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
