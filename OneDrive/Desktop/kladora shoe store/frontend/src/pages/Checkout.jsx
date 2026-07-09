import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from '../api/axios';

export default function Checkout() {
  const { cart, fetchCart } = useCart();
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async () => {
    try {
      await axios.post('/orders/', { shipping_address: address, payment_method: 'mpesa' });
      setStatus('Order placed successfully!');
      fetchCart();
    } catch (err) {
      setStatus('Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <p className="mb-4">Total: KSh {cart.total_price}</p>
      <textarea
        placeholder="Shipping address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="w-full bg-gray-800 p-3 rounded mb-4"
        rows={4}
      />
      <button onClick={handleSubmit} className="bg-white text-black px-6 py-3 rounded font-semibold">
        Place Order
      </button>
      {status && <p className="mt-4">{status}</p>}
    </div>
  );
}