import { useEffect, useState } from "react";
import axios from "../../api/axios";

const STATUS_OPTIONS = ["pending", "paid", "shipped", "delivered", "cancelled"];

function formatKsh(amount) {
  const value = Number(amount) || 0;
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(isoString) {
  if (!isoString) return "";
  return new Date(isoString).toLocaleString("en-KE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function customerLabel(order) {
  if (!order.customer) return "Guest";
  if (typeof order.customer === "object") {
    return order.customer.username ?? order.customer.email ?? `Customer #${order.customer.id}`;
  }
  return `Customer #${order.customer}`;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [rowErrors, setRowErrors] = useState({});
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = () => {
    setError(null);
    axios
      .get("/orders/all/")
      .then((res) => {
        const sorted = [...res.data].sort((a, b) => {
          const dateA = a.created_at ? new Date(a.created_at) : 0;
          const dateB = b.created_at ? new Date(b.created_at) : 0;
          if (dateA && dateB) return dateB - dateA;
          return b.id - a.id;
        });
        setOrders(sorted);
      })
      .catch(() => setError("Couldn't load orders. Check your connection and try again."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    setRowErrors((prev) => ({ ...prev, [orderId]: null }));
    try {
      await axios.patch(`/orders/${orderId}/status/`, { status: newStatus });
      fetchOrders();
    } catch {
      setRowErrors((prev) => ({
        ...prev,
        [orderId]: "Update failed — try again.",
      }));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white p-6 md:p-10">
      <header className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8A8A8E] font-['Space_Grotesk']">
          Kladora <span className="text-white">/ Orders</span>
        </p>
      </header>

      {error && (
        <div className="mb-6 border border-[#8A8A8E]/40 px-4 py-3 text-sm text-[#8A8A8E] font-['Inter']">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="h-16 bg-[#1C1C1E] animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <p className="text-sm text-[#8A8A8E] font-['Inter']">
          No orders yet — nothing to show until your first sale.
        </p>
      ) : (
        <div className="border border-[#1C1C1E] divide-y divide-[#1C1C1E]">
          {orders.map((order) => (
            <div
              key={order.id}
              className="px-5 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
            >
              <div>
                <p className="font-['Inter'] font-semibold">
                  Order #{order.id}{" "}
                  <span className="font-normal text-[#8A8A8E]">— {customerLabel(order)}</span>
                </p>
                <p className="text-sm font-['JetBrains_Mono'] text-[#8A8A8E] mt-1">
                  {formatKsh(order.total_amount)} · {order.payment_method}
                  {order.created_at && <> · {formatDate(order.created_at)}</>}
                </p>
                {rowErrors[order.id] && (
                  <p className="text-xs text-[#8A8A8E] mt-1">{rowErrors[order.id]}</p>
                )}
              </div>

              <select
                value={order.status}
                disabled={updatingId === order.id}
                onChange={(e) => updateStatus(order.id, e.target.value)}
                className="bg-[#1C1C1E] border border-[#2A2A2E] text-white text-sm font-['Inter'] px-3 py-2 disabled:opacity-50"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
