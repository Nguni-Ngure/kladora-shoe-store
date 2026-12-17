import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios"; // adjust to your actual axios instance path

/**
 * Kladora — Admin Dashboard
 *
 * Visual direction: command-console / HUD, strictly white / black / grey —
 * no accent hue. Signature element: corner-bracket "reticle" frame around
 * the headline revenue figure.
 *
 * Fonts — add to index.html <head>:
 *   <link rel="preconnect" href="https://fonts.googleapis.com">
 *   <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
 *
 * Real endpoints (confirmed from orders/views.py):
 *   GET /orders/analytics/  -> SalesAnalyticsView, founder_admin only
 *     { total_revenue_30d, total_orders_30d, all_time_orders }
 *     Note: total_orders_30d only counts orders with status='paid' in the
 *     last 30 days — it is NOT a count of all orders regardless of status.
 *     There is no daily series and no prior-period figure, so no sparkline
 *     or trend delta is shown here — there's nothing real to back it.
 *   GET /auth/audit-log/   -> [{ id, user, action, target_model, target_id, timestamp }]
 *     Returns the full log; sliced client-side to the most recent entries.
 */

function formatKsh(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function timeStamp(isoString) {
  return new Date(isoString).toLocaleString("en-KE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function describeAction(entry) {
  const target = entry.target_model ? `${entry.target_model} #${entry.target_id}` : "an item";
  const verbs = {
    create: "added",
    update: "updated",
    delete: "removed",
    updated_order_status: "updated status on",
  };
  const verb = verbs[entry.action] ?? entry.action.replace(/_/g, " ");
  return { actor: entry.user, verb, target };
}

/** Thin corner-bracket frame — the one signature element on this page. */
function CornerBrackets() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <path d="M0.5 8 V0.5 H8" fill="none" stroke="#FFFFFF" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      <path d="M92 0.5 H99.5 V8" fill="none" stroke="#FFFFFF" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      <path d="M0.5 92 V99.5 H8" fill="none" stroke="#FFFFFF" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      <path d="M92 99.5 H99.5 V92" fill="none" stroke="#FFFFFF" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function AuditFeed({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <p className="text-sm text-[#8A8A8E] font-['Inter']">
        No activity logged yet — actions you and your co-founder take will show up here.
      </p>
    );
  }

  return (
    <div>
      <p className="text-xs font-['JetBrains_Mono'] text-[#8A8A8E] mb-4">
        <span className="inline-block h-1.5 w-1.5 bg-white rounded-full mr-2 animate-pulse align-middle" />
        tracking activity_
      </p>
      <ul>
        {entries.map((entry, i) => {
          const { actor, verb, target } = describeAction(entry);
          return (
            <li
              key={entry.id}
              className={`py-3 flex items-center justify-between gap-4 ${
                i !== entries.length - 1 ? "border-b border-[#1C1C1E]" : ""
              }`}
            >
              <p className="text-sm font-['Inter'] text-white leading-snug">
                <span className="font-semibold">{actor}</span>{" "}
                <span className="text-[#8A8A8E]">{verb}</span> {target}
              </p>
              <span className="shrink-0 text-[11px] font-['JetBrains_Mono'] text-[#8A8A8E]">
                {timeStamp(entry.timestamp)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [auditEntries, setAuditEntries] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      const [analyticsResult, auditResult] = await Promise.allSettled([
        api.get("/orders/analytics/"),
        api.get("/auth/audit-log/"),
      ]);
      if (cancelled) return;

      if (analyticsResult.status === "fulfilled") {
        setAnalytics(analyticsResult.value.data);
      }
      if (auditResult.status === "fulfilled") {
        const sorted = [...auditResult.value.data].sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );
        setAuditEntries(sorted.slice(0, 8));
      }

      if (analyticsResult.status === "rejected" && auditResult.status === "rejected") {
        setError("Couldn't load dashboard data. Check your connection and try again.");
      } else if (analyticsResult.status === "rejected") {
        setError("Couldn't load sales analytics. Check your connection and try again.");
      } else if (auditResult.status === "rejected") {
        setError("Couldn't load recent activity. Check your connection and try again.");
      }

      setLoading(false);
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const revenue = analytics?.total_revenue_30d ?? 0;
  const paidOrders30d = analytics?.total_orders_30d ?? 0;
  const allTimeOrders = analytics?.all_time_orders ?? 0;

  return (
    <div
      className="min-h-screen bg-[#0A0A0B] text-white p-6 md:p-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <header className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8A8A8E] font-['Space_Grotesk']">
          Kladora <span className="text-white">/ Admin Console</span>
        </p>
      </header>

      {error && (
        <div className="mb-6 border border-[#8A8A8E]/40 px-4 py-3 text-sm text-[#8A8A8E] font-['Inter']">
          {error}
        </div>
      )}

      {/* Headline revenue panel with corner-bracket frame */}
      <section className="relative bg-[#0A0A0B] px-8 py-8 md:px-10 md:py-9 mb-6">
        <CornerBrackets />
        <p className="text-[11px] tracking-[0.25em] uppercase text-[#8A8A8E] font-['Space_Grotesk'] mb-3">
          Revenue — Paid Orders, Last 30 Days
        </p>
        {loading ? (
          <div className="h-12 w-48 bg-[#1C1C1E] animate-pulse" />
        ) : (
          <span className="text-4xl md:text-6xl font-['Space_Grotesk'] font-semibold tracking-tight">
            {formatKsh(revenue)}
          </span>
        )}
      </section>

      {/* Two-column body */}
      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-[#0A0A0B] border border-[#1C1C1E] px-6 py-6">
          <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#8A8A8E] font-['Space_Grotesk'] mb-5">
            Orders
          </h2>
          {loading ? (
            <div className="space-y-4">
              <div className="h-8 bg-[#1C1C1E] animate-pulse" />
              <div className="h-8 bg-[#1C1C1E] animate-pulse" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-['Inter'] text-[#8A8A8E]">Paid, last 30 days</span>
                <span className="text-lg font-['JetBrains_Mono']">{paidOrders30d}</span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#1C1C1E] pt-4">
                <span className="text-sm font-['Inter'] text-[#8A8A8E]">All-time orders</span>
                <span className="text-lg font-['JetBrains_Mono']">{allTimeOrders}</span>
              </div>
            </div>
          )}
        </section>

        <section className="bg-[#0A0A0B] border border-[#1C1C1E] px-6 py-6">
          <h2 className="text-[11px] tracking-[0.2em] uppercase text-[#8A8A8E] font-['Space_Grotesk'] mb-5">
            Recent Activity
          </h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((k) => (
                <div key={k} className="h-8 bg-[#1C1C1E] animate-pulse" />
              ))}
            </div>
          ) : (
            <AuditFeed entries={auditEntries} />
          )}
        </section>
      </div>

      {/* Navigation to the other admin pages */}
      <div className="flex flex-wrap gap-4 mt-6">
        <Link
          to="/admin/orders"
          className="px-6 py-3 bg-white text-black font-['Inter'] font-semibold text-sm hover:bg-[#E5E5E5] transition-colors"
        >
          Manage Orders
        </Link>
       <Link
          to="/admin/audit-log"
          className="px-6 py-3 border border-[#2A2A2E] text-white font-['Inter'] font-semibold text-sm hover:border-white transition-colors"
        >
          Audit Log
       </Link>
      <Link
          to="/admin/testimonials"
          className="px-6 py-3 border border-[#2A2A2E] text-white font-['Inter'] font-semibold text-sm hover:border-white transition-colors"
        >
          Testimonials
      </Link>
      </div>
    </div>
  );
}
