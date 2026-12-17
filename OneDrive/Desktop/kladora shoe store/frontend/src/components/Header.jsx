import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';
import { FaWhatsapp } from 'react-icons/fa6';

export default function Header() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showContact, setShowContact] = useState(false);
  const itemCount = (cart.items || []).reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
 };

  return (
    <header className="sticky top-0 z-40 bg-[var(--kd-bg)]/95 backdrop-blur border-b border-[var(--kd-border)]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">

        <Link to="/" className="shrink-0">
          <span
            className="text-[var(--kd-text)] font-bold tracking-[0.1em] text-xl"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            KLADORA
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-[var(--kd-surface)] border border-[var(--kd-border)] rounded-full px-2 py-2 text-sm text-[var(--kd-text)] mx-auto">
          <Link to="/" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">Home</Link>
          <Link to="/shop" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">Shop</Link>
          <Link to="/shop" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">Collection</Link>
          <Link to="/shop" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">New Releases</Link>
          <Link to="/mtumba" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">Mtumba Collection</Link>
          <Link to="/about" className="px-4 py-1.5 rounded-full hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors">About Us</Link>
        </nav>

        <div className="flex items-center gap-4 shrink-0">

          <ThemeToggle />

          <form onSubmit={handleSearch} className="hidden sm:flex items-center bg-[var(--kd-surface)] border border-[var(--kd-border)] rounded-full pl-4 pr-1 py-1 w-48 lg:w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="flex-1 bg-transparent text-sm text-[var(--kd-text)] placeholder-[var(--kd-muted)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="w-7 h-7 rounded-full bg-[var(--kd-accent)] text-[var(--kd-accent-text)] flex items-center justify-center shrink-0"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </button>
          </form>

          <Link to="/cart" className="relative shrink-0 text-[var(--kd-text)]" aria-label="Cart">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6h15l-1.5 9h-12z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1" fill="currentColor" />
              <circle cx="18" cy="20" r="1" fill="currentColor" />
              <path d="M6 6L4 3H2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>

          <div className="relative hidden sm:block">
            <button
              onClick={() => setShowContact((v) => !v)}
              className="bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-5 py-2 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors"
            >
              Get in touch
            </button>

            {showContact && (
              <div className="absolute right-0 mt-2 w-72 bg-[var(--kd-surface)] border border-[var(--kd-border)] rounded-2xl shadow-lg p-4 z-50">
                <p className="text-[var(--kd-muted)] text-xs mb-3">
                  Reach us by phone or WhatsApp — we respond right away.
                </p>

                <a
                  href="tel:+254117407224"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--kd-bg)] transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--kd-text)]">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-sm text-[var(--kd-text)]">+254 117 407 224</span>
                </a>

                <a
                  href="https://wa.me/254117407224"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--kd-bg)] transition-colors"
                >
                  <FaWhatsapp size={18} className="text-[var(--kd-text)]" />
                  <span className="text-sm text-[var(--kd-text)]">WhatsApp</span>
                </a>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}