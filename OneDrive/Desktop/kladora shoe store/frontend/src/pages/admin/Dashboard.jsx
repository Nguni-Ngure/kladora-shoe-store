import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get('/analytics/').then((res) => setStats(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Founder Dashboard</h1>
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900 p-6 rounded">
            <p className="text-gray-400 text-sm">Revenue (30d)</p>
            <p className="text-2xl font-bold">KSh {stats.total_revenue_30d}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded">
            <p className="text-gray-400 text-sm">Orders (30d)</p>
            <p className="text-2xl font-bold">{stats.total_orders_30d}</p>
          </div>
          <div className="bg-gray-900 p-6 rounded">
            <p className="text-gray-400 text-sm">All-Time Orders</p>
            <p className="text-2xl font-bold">{stats.all_time_orders}</p>
          </div>
        </div>
      )}
      <div className="flex gap-4">
        <Link to="/admin/orders" className="bg-white text-black px-6 py-3 rounded font-semibold">
          Manage Orders
        </Link>
        <Link to="/admin/audit-log" className="bg-gray-700 px-6 py-3 rounded font-semibold">
          Audit Log
        </Link>
      </div>
    </div>
  );
}