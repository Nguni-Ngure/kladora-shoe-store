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

  const addItem = async (productId, sizeId, quantity = 1, colorId = null) => {
    await axios.post('/cart/add/', { product_id: productId, size_id: sizeId, quantity, color_id: colorId });
    fetchCart();
  };

  const addMtumbaItem = async (mtumbaShoeId) => {
    await axios.post('/cart/add/', { mtumba_shoe_id: mtumbaShoeId, quantity: 1 });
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
    <CartContext.Provider value={{ cart, addItem, addMtumbaItem, updateItem, removeItem, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);