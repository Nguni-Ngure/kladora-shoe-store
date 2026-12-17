import { useState } from 'react';
import { useCart } from '../context/CartContext';
import axios from '../api/axios';

export default function Checkout() {
  const { cart, fetchCart } = useCart();
  const [name, setName] = useState(''); // NEW
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState(''); // moved up from the 'payment' step
  const [status, setStatus] = useState('');
  const [orderId, setOrderId] = useState(null);
  const [step, setStep] = useState('address');
  const [orderTotal, setOrderTotal] = useState(null);
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [creatingOrder, setCreatingOrder] = useState(false);
  const [payingNow, setPayingNow] = useState(false);

  const handleCreateOrder = async () => {
    if (creatingOrder) return;
    setCreatingOrder(true);
    try {
     const res = await axios.post('/orders/', {
       guest_name: name,
       guest_phone: phone,
       shipping_address: address,
       payment_method: 'mpesa',
       idempotency_key: idempotencyKey,
    });
    setOrderId(res.data.id);
    setOrderTotal(res.data.total_amount);
    setStep('payment');
    fetchCart();
    } catch (err) {
    setStatus('Could not create order.');
    } finally {
    setCreatingOrder(false);
    }
  };

 const handlePay = async () => {
  if (payingNow) return;
  setPayingNow(true);
  setStatus('Sending STK push to your phone...');
  try {
    await axios.post('/payments/mpesa/stk-push/', { order_id: orderId, phone_number: phone });
    setStatus('Check your phone and enter your M-Pesa PIN to complete payment.');
  } catch (err) {
    setStatus(err.response?.data?.error || 'Payment request failed.');
  } finally {
    setPayingNow(false);
  }
 };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <p className="mb-4">Total: KSh {orderTotal ?? cart.total_price}</p>

      {step === 'address' && (
        <>
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded mb-4"
          />
          <input
            type="text"
            placeholder="M-Pesa phone number (2547XXXXXXXX)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded mb-4"
          />
          <textarea
            placeholder="Shipping address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full bg-gray-800 p-3 rounded mb-4"
            rows={4}
          />
          <button
            onClick={handleCreateOrder}
            disabled={creatingOrder}
            className="bg-white text-black px-6 py-3 rounded font-semibold disabled:opacity-50"
          >
            {creatingOrder ? 'Placing order...' : 'Continue to Payment'}
          </button>
        </>
      )}

      {step === 'payment' && (
        <>
          <p className="mb-4 text-gray-400">Sending payment request to {phone}</p>
          <button
             onClick={handlePay}
             disabled={payingNow}
             className="bg-green-600 px-6 py-3 rounded font-semibold disabled:opacity-50"
          >
             {payingNow ? 'Sending request...' : 'Pay with M-Pesa'}
          </button>
        </>
      )}

      {status && <p className="mt-4">{status}</p>}
    </div>
  );
}