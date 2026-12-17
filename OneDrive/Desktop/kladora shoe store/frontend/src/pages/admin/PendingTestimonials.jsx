import { useEffect, useState } from 'react';
import api from '../../api/axios';

export default function PendingTestimonials() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(null);

  const load = () => {
    api.get('/testimonials/admin/')
      .then((res) => setItems(res.data))
      .catch(() => setError('Could not load testimonials.'));
  };

  useEffect(() => { load(); }, []);

  const approve = async (id) => {
    await api.post(`/testimonials/${id}/approve/`);
    load();
  };

  const remove = async (id) => {
    await api.delete(`/testimonials/${id}/delete/`);
    load();
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white p-6 md:p-10">
      <header className="mb-8">
        <p className="text-xs tracking-[0.3em] uppercase text-[#8A8A8E] font-['Space_Grotesk']">
          Kladora <span className="text-white">/ Testimonials</span>
        </p>
      </header>

      {error && (
        <div className="mb-6 border border-[#8A8A8E]/40 px-4 py-3 text-sm text-[#8A8A8E] font-['Inter']">
          {error}
        </div>
      )}
      {!items && !error && <p className="text-sm text-[#8A8A8E] font-['Inter']">Loading...</p>}
      {items && items.length === 0 && (
        <p className="text-sm text-[#8A8A8E] font-['Inter']">No testimonials yet.</p>
      )}

      <div className="space-y-4">
        {items && items.map((t) => (
          <div key={t.id} className="bg-[#0A0A0B] border border-[#1C1C1E] px-6 py-5 flex items-start justify-between gap-6">
            <div>
              <p className="text-sm font-semibold font-['Inter']">
                {t.name}{' '}
                <span className={`text-xs ml-2 ${t.approved ? 'text-[#8A8A8E]' : 'text-white'}`}>
                  {t.approved ? 'approved' : 'pending'}
                </span>
              </p>
              <p className="text-sm text-[#8A8A8E] font-['Inter'] mt-1">{t.text}</p>
            </div>
            <div className="flex gap-3 shrink-0">
              {!t.approved && (
                <button
                  onClick={() => approve(t.id)}
                  className="px-4 py-2 bg-white text-black text-sm font-semibold font-['Inter'] hover:bg-[#E5E5E5] transition-colors"
                >
                  Approve
                </button>
              )}
              <button
                onClick={() => remove(t.id)}
                className="px-4 py-2 border border-[#2A2A2E] text-white text-sm font-semibold font-['Inter'] hover:border-white transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}