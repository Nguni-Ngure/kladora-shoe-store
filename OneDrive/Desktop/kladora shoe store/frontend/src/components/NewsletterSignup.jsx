import { useState } from 'react';
import api from '../api/axios';

import newsletterBg from '../assets/newsletter-bg.png';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('sending');

    try {
      await api.post('/newsletter/subscribe/', { email });
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setError(
        err.response?.data?.email?.[0] ||
        'Something went wrong - try again.'
      );
    }
  };

  return (
    <section
      className="relative py-16 px-6 text-center overflow-hidden"
      style={{
        backgroundImage: `url(${newsletterBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="max-w-xl mx-auto">
        <h2
          className="text-white text-3xl md:text-4xl font-black uppercase mb-3"
          style={{
            fontFamily: '"Space Grotesk", sans-serif',
          }}
        >
          Don't Miss the Next Drop
        </h2>

        <p className="text-[#E8DDC7] text-sm mb-8">
          Be the first to know when our next sneaker lands — early access,
          exclusive deals, behind-the-scenes looks.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex items-center bg-white rounded-full p-1.5 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent text-sm text-black placeholder-gray-500 px-4 py-2 focus:outline-none"
          />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="bg-black text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-gray-800 transition-colors shrink-0"
          >
            {status === 'sending' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {status === 'success' && (
          <p className="text-xs text-[#8A8A8E] mt-3">
            Subscribed!
          </p>
        )}

        {status === 'error' && (
          <p className="text-xs text-red-400 mt-3">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}