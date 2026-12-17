import { useEffect, useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function getImageUrl(product) {
  if (!product.images || product.images.length === 0) return null;
  return product.images.find((img) => img.is_primary)?.image || product.images[0].image;
}

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [nextPage, setNextPage] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);

  const query = searchParams.get('q')?.trim().toLowerCase() || '';
  const categorySlug = searchParams.get('category') || '';
  const brandFilter = searchParams.get('brand') || '';

  useEffect(() => {
  axios
    .get('/products/', { params: { page: 1 } })
    .then((res) => {
      setProducts(res.data.results);
      setNextPage(res.data.next ? 2 : null);
    })
    .finally(() => setLoading(false));
  }, []);
  const brands = useMemo(() => {
  const set = new Set(products.map((p) => p.brand).filter(Boolean));
  return Array.from(set).sort();
  }, [products]);  

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery =
        !query ||
        p.name?.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query);
     const productCategorySlug =
       typeof p.category === 'object' ? p.category?.slug : p.category;
       const matchesCategory = !categorySlug || productCategorySlug === categorySlug;
       const matchesBrand = !brandFilter || p.brand === brandFilter;
  return matchesQuery && matchesCategory && matchesBrand;
    });
  }, [products, query, categorySlug, brandFilter]);

  const handleLoadMore = async () => {
  if (!nextPage || loadingMore) return;
  setLoadingMore(true);
  try {
    const res = await axios.get('/products/', { params: { page: nextPage } });
    setProducts((prev) => [...prev, ...res.data.results]);
    setNextPage(res.data.next ? nextPage + 1 : null);
  } finally {
    setLoadingMore(false);
  }
  };

  const gridRef = useRef(null);

useGSAP(() => {
  if (loading) return;
  gsap.utils.toArray('.product-card').forEach((card) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );
  });
}, { scope: gridRef, dependencies: [filtered, loading] });

  const seoTitle = brandFilter
  ? `${brandFilter} Shoes | Shop Kladora`
  : categorySlug
  ? `${categorySlug} Shoes | Shop Kladora`
  : query
  ? `Search results for "${query}" | Kladora`
  : 'Shop All Shoes | One Store, Every Brand — Kladora';

  const seoDescription = brandFilter
  ? `Browse ${brandFilter} shoes on Kladora — genuine styles, easy checkout, delivered across Kenya.`
  : 'From sneakers — filter by brand, find your size, and check out in one place. Kladora puts every shoe you want on one shelf.';

  return (
    <div className="bg-[var(--kd-bg)] min-h-screen">
       <SEO title={seoTitle} description={seoDescription} />
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1
          className="text-[var(--kd-text)] text-3xl md:text-4xl font-bold uppercase mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Shop
        </h1>
        <div className="flex flex-wrap gap-2 mb-6">
  <button
    onClick={() => setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('brand');
      return next;
    })}
    className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
      !brandFilter
        ? 'bg-[var(--kd-accent)] text-[var(--kd-accent-text)] border-[var(--kd-accent)]'
        : 'border-[var(--kd-border)] text-[var(--kd-text)] hover:border-[var(--kd-accent)]'
    }`}
  >
    All
  </button>
  {brands.map((b) => (
    <button
      key={b}
      onClick={() => setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('brand', b);
        return next;
      })}
      className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
        brandFilter === b
          ? 'bg-[var(--kd-accent)] text-[var(--kd-accent-text)] border-[var(--kd-accent)]'
          : 'border-[var(--kd-border)] text-[var(--kd-text)] hover:border-[var(--kd-accent)]'
      }`}
    >
      {b}
    </button>
  ))}
</div>
        {(query || categorySlug) && (
          <p className="text-[var(--kd-muted)] text-sm mb-8">
            {query && <>Results for "{query}"</>}
            {query && categorySlug && ' · '}
            {categorySlug && <>Category: {categorySlug}</>}
          </p>
        )}
        {!query && !categorySlug && <div className="mb-8" />}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="aspect-square bg-[var(--kd-surface)] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-[var(--kd-muted)]">No products found.</p>
        ) : (
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filtered.map((product) => {
              const img = getImageUrl(product);
              return (
                <div key={product.id} className="product-card bg-[var(--kd-surface)] rounded-xl p-4">
                  <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-4">
                    {img ? (
                      <img src={img} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-xs">
                        No image
                      </div>
                    )}
                  </div>
                  <h2 className="text-[var(--kd-text)] font-semibold text-sm truncate">{product.name}</h2>
                  <p className="text-[var(--kd-muted)] text-xs mb-2">{product.brand}</p>
                  <p className="text-[var(--kd-accent)] font-bold text-sm mb-3">
                    {formatKsh(product.discount_price || product.price)}
                  </p>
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
                {nextPage && (
                    <div className="flex justify-center mt-8">
                      <button
                        onClick={handleLoadMore}
                        disabled={loadingMore}
                        className="px-6 py-2.5 rounded-full border border-[var(--kd-border)] text-[var(--kd-text)] font-semibold text-sm hover:border-[var(--kd-accent)] disabled:opacity-50"
                      >
                        {loadingMore ? 'Loading...' : 'Load More'}
                      </button>
                    </div>
                 )}
               </div>
              );
            })}
          </div>
        )}
      </div>
    <Footer />
    </div>
  );
}