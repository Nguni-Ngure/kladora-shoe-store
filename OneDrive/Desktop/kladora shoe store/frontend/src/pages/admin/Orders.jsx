import { useEffect, useState } from 'react';
import axios from '../../api/axios';

const STATUS_OPTIONS = ['pending', 'paid', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    axios.get('/orders/all/').then((res) => setOrders(res.data));
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId, newStatus) => {
    await axios.patch(`/orders/${orderId}/status/`, { status: newStatus });
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">All Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-gray-900 p-4 rounded flex justify-between items-center">
            <div>
              <p className="font-semibold">Order #{order.id}</p>
              <p className="text-gray-400 text-sm">KSh {order.total_amount} — {order.payment_method}</p>
            </div>
            <select
              value={order.status}
              onChange={(e) => updateStatus(order.id, e.target.value)}
              className="bg-gray-800 px-3 py-2 rounded"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        ))}
        {orders.length === 0 && <p className="text-gray-400">No orders yet.</p>}
      </div>
    </div>
  );
}