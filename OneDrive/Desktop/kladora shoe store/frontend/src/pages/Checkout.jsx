import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from '../api/axios';

export default function Checkout() {
  const { cart, fetchCart } = useCart();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('');
  const [orderId, setOrderId] = useState(null);
  const [step, setStep] = useState('address');

  const handleCreateOrder = async () => {
    try {
      const res = await axios.post('/orders/', { shipping_address: address, payment_method: 'mpesa' });
      setOrderId(res.data.id);
      setStep('payment');
      fetchCart();
    } catch (err) {
      setStatus('Could not create order.');
    }
  };

  const handlePay = async () => {
    setStatus('Sending STK push to your phone...');
    try {
      await axios.post('/payments/mpesa/stk-push/', { order_id: orderId, phone_number: phone });
      setStatus('Check your phone and enter your M-Pesa PIN to complete payment.');
    } catch (err) {
      setStatus('Payment request failed.');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <p className="mb-4">Total: KSh {cart.total_price}</p>

      {step === 'address' && (
        <>
          <textarea
            placeholder="Shipping address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded mb-4"
            rows={4}
          />
          <button onClick={handleCreateOrder} className="bg-white text-black px-6 py-3 rounded font-semibold">
            Continue to Payment
          </button>
        </>
      )}

      {step === 'payment' && (
        <>
          <input
            type="text"
            placeholder="M-Pesa phone number (2547XXXXXXXX)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded mb-4"
          />
          <button onClick={handlePay} className="bg-green-600 px-6 py-3 rounded font-semibold">
            Pay with M-Pesa
          </button>
        </>
      )}

      {status && <p className="mt-4">{status}</p>}
    </div>
  );
}