import { createContext, useContext, useState, useEffect } from 'react';
import axios from '../api/axios';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState({ items: [], total_price: 0 });

  const fetchCart = async () => {
    try {
      const res = await axios.get('/cart/');
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addItem = async (productId, sizeId, quantity = 1) => {
    await axios.post('/cart/add/', { product_id: productId, size_id: sizeId, quantity });
    fetchCart();
  };

  const updateItem = async (itemId, quantity) => {
    await axios.patch(`/cart/item/${itemId}/`, { quantity });
    fetchCart();
  };

  const removeItem = async (itemId) => {
    await axios.delete(`/cart/item/${itemId}/`);
    fetchCart();
  };

  useEffect(() => { fetchCart(); }, []);

  return (
    <CartContext.Provider value={{ cart, addItem, updateItem, removeItem, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);