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

function ProductRow({ title, products, viewAllHref }) {
  const { addItem } = useCart();
  if (products.length === 0) return null;

  return (
    <div className="mb-12">
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="text-[var(--kd-text)] font-bold uppercase tracking-wide">{title}</h3>
        <Link to={viewAllHref} className="text-[var(--kd-accent)] text-sm hover:underline">
          Explore More →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.slice(0, 4).map((product) => {
          const img = getImageUrl(product);
          return (
            <div key={product.id} className="bg-[var(--kd-surface)] rounded-lg p-3">
              <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-2">
                {img ? (
                  <img src={img} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-xs">
                    No image
                  </div>
                )}
              </div>
              <p className="text-[var(--kd-text)] text-xs font-semibold truncate">{product.name}</p>
              <p className="text-[var(--kd-accent)] text-xs mb-2">{formatKsh(product.discount_price || product.price)}</p>

              <div className="flex gap-1">
                <Link
                  to={`/product/${product.slug || product.id}`}
                  className="flex-1 text-center border border-[var(--kd-accent)] text-[var(--kd-accent)] px-2 py-1.5 rounded-full text-[10px] font-semibold hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors"
                >
                  View Product
                </Link>
                {product.sizes?.length > 0 && (
                  <button
                    onClick={() => addItem(product.id, product.sizes[0].id, 1)}
                    className="flex-1 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-2 py-1.5 rounded-full text-[10px] font-semibold hover:bg-[var(--kd-accent-hover)] transition-colors"
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OurCollection() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get('/products/').then((res) => setProducts(res.data.results)).catch(() => {});
    axios.get('/categories/').then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const newArrivals = [...products]
    .sort((a, b) => {
      if (a.created_at && b.created_at) return new Date(b.created_at) - new Date(a.created_at);
      return b.id - a.id;
    })
    .slice(0, 4);

  return (
    <section className="bg-[var(--kd-bg)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase text-center mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Our Collection
        </h2>

        <ProductRow title="New Arrivals" products={newArrivals} viewAllHref="/shop" />

        {categories.map((cat) => {
          const catSlug = cat.slug;
          const catProducts = products.filter((p) => {
            const productCatSlug = typeof p.category === 'object' ? p.category?.slug : p.category;
            return productCatSlug === catSlug;
          });
          return (
            <ProductRow
              key={cat.id}
              title={cat.name}
              products={catProducts}
              viewAllHref={`/shop?category=${catSlug}`}
            />
          );
        })}
      </div>
    </section>
  );
}