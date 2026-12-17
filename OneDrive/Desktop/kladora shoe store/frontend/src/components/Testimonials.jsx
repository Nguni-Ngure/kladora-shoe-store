import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', text: '' });
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let cancelled = false;
    api.get('/testimonials/approved/')
      .then((res) => { if (!cancelled) setTestimonials(res.data); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setStatus('sending');
    try {
      await api.post('/testimonials/', form);
      setForm({ name: '', text: '' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const looped = testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  return (
    <section className="bg-[var(--kd-bg)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase text-center mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          What Our Community Says
        </h2>

        {!loading && testimonials.length === 0 && (
          <p className="text-[var(--kd-muted)] text-sm text-center mb-10">
            No reviews yet — be the first to share your experience.
          </p>
        )}

        {testimonials.length > 0 && (
          <div className="relative w-full overflow-hidden mb-12">
            <div className="flex w-max kd-marquee-track">
              {looped.map((t, i) => (
                <div
                  key={i}
                  className="bg-[var(--kd-surface)] rounded-xl p-6 border border-dashed border-[var(--kd-border)] w-72 shrink-0 mx-3"
                >
                  <p className="text-[var(--kd-text)] text-sm italic mb-4">"{t.text}"</p>
                  <p className="text-[var(--kd-text)] text-sm font-semibold">{t.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-3">
          <p className="text-[var(--kd-muted)] text-sm text-center mb-2">Write a testimonial</p>
          <input
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-[var(--kd-surface)] border border-[var(--kd-border)] text-[var(--kd-text)] px-4 py-2 rounded-full text-sm focus:outline-none focus:border-[var(--kd-accent)]"
          />
          <textarea
            placeholder="Your experience with Kladora"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            rows={3}
            className="w-full bg-[var(--kd-surface)] border border-[var(--kd-border)] text-[var(--kd-text)] px-4 py-2 rounded-2xl text-sm focus:outline-none focus:border-[var(--kd-accent)]"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-6 py-2 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors"
          >
            {status === 'sending' ? 'Submitting...' : 'Submit'}
          </button>
          {status === 'success' && (
            <p className="text-[var(--kd-muted)] text-xs text-center">
              Thanks! Your testimonial will appear after approval.
            </p>
          )}
          {status === 'error' && (
            <p className="text-xs text-center text-red-500">Something went wrong — try again.</p>
          )}
        </form>
      </div>
    </section>
  );
}