import { useEffect, useState } from 'react';
import axios from '../../api/axios';

export default function AuditLogPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get('/auth/audit-log/').then((res) => setLogs(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Audit Log</h1>
      <div className="space-y-2">
        {logs.map((log) => (
          <div key={log.id} className="bg-gray-900 p-3 rounded text-sm">
            <span className="font-semibold">{log.user}</span> — {log.action.replace(/_/g, ' ')}
            {log.target_model && <span className="text-gray-400"> on {log.target_model} #{log.target_id}</span>}
            <span className="text-gray-500 float-right">{new Date(log.timestamp).toLocaleString()}</span>
          </div>
        ))}
        {logs.length === 0 && <p className="text-gray-400">No activity yet.</p>}
      </div>
    </div>
  );
}