import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';

function getImageUrl(product) {
  if (!product.images || product.images.length === 0) return null;
  return product.images.find((img) => img.is_primary)?.image || product.images[0].image;
}

function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function TrendingProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    axios
      .get('/products/')
      .then((res) => setProducts(res.data.results.slice(0, 6)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-[var(--kd-bg)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase mb-8"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Trending Products
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((k) => (
              <div key={k} className="aspect-square bg-[var(--kd-surface)] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <p className="text-[var(--kd-muted)]">No products yet.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => {
              const img = getImageUrl(product);
              return (
                <div key={product.id} className="bg-[var(--kd-surface)] rounded-xl p-4 relative group">
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="absolute top-4 right-4 text-[var(--kd-text)]"
                    aria-label="Add to wishlist"
                    title="Wishlist (coming soon)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3C19 5 21.5 8.5 19.5 12.5 17 16.65 12 21 12 21z" />
                    </svg>
                  </button>
                  <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-4">
                    {img ? (
                      <img src={img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-xs">
                        No image
                      </div>
                    )}
                  </div>
                  <p className="text-[var(--kd-accent)] font-bold">{formatKsh(product.discount_price || product.price)}</p>
                  <p className="text-[var(--kd-text)] font-semibold text-sm mb-3">{product.name}</p>

                  <div className="flex gap-2">
                    <Link
                      to={`/product/${product.slug || product.id}`}
                      className="flex-1 text-center border border-[var(--kd-accent)] text-[var(--kd-accent)] px-3 py-2 rounded-full text-xs font-semibold hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors"
                    >
                      View Product
                    </Link>
                    {product.sizes?.length > 0 && (
                      <button
                        onClick={() => addItem(product.id, product.sizes[0].id, 1)}
                        className="flex-1 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-3 py-2 rounded-full text-xs font-semibold hover:bg-[var(--kd-accent-hover)] transition-colors"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}