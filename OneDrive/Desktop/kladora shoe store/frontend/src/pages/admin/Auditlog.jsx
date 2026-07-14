import { useEffect, useState } from "react";
import axios from "../../api/axios";

function formatDate(isoString) {
  return new Date(isoString).toLocaleString("en-KE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AuditLogPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("/auth/audit-log/")
      .then((res) => {
        const sorted = [...res.data].sort(
          (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
        );
        setLogs(sorted);
      })
      .catch(() => setError("Couldn't load the audit log. Check your connection and try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white p-6 md:p-10">
      <header className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8A8A8E] font-['Space_Grotesk']">
          Kladora <span className="text-white">/ Audit Log</span>
        </p>
      </header>

      {error && (
        <div className="mb-6 border border-[#8A8A8E]/40 px-4 py-3 text-sm text-[#8A8A8E] font-['Inter']">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((k) => (
            <div key={k} className="h-10 bg-[#1C1C1E] animate-pulse" />
          ))}
        </div>
      ) : logs.length === 0 ? (
        <p className="text-sm text-[#8A8A8E] font-['Inter']">
          No activity logged yet — actions you and your co-founder take will show up here.
        </p>
      ) : (
        <div className="border border-[#1C1C1E] divide-y divide-[#1C1C1E]">
          {logs.map((log) => (
            <div
              key={log.id}
              className="px-5 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-1"
            >
              <p className="text-sm font-['Inter']">
                <span className="font-semibold">{log.user}</span>{" "}
                <span className="text-[#8A8A8E]">{log.action.replace(/_/g, " ")}</span>
                {log.target_model && (
                  <span className="text-[#8A8A8E]">
                    {" "}
                    on {log.target_model} #{log.target_id}
                  </span>
                )}
              </p>
              <span className="shrink-0 text-[11px] font-['JetBrains_Mono'] text-[#8A8A8E]">
                {formatDate(log.timestamp)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
