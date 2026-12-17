import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

function buildWhatsappLink(product, selectedSizeLabel) {
  const message = `Hi Kladora, I'd like to buy this: ${product.name} (${product.brand}, size ${selectedSizeLabel}) — ${formatKsh(product.discount_price || product.price)}. Is it still available?`;
  return `https://wa.me/254117407224?text=${encodeURIComponent(message)}`;
}

function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios.get(`/products/${slug}/`)
      .then((res) => {
        setProduct(res.data);
        setSelectedSize(res.data.sizes?.[0]?.id || null);
        setSelectedColor(res.data.colors?.[0]?.id || null);
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  const colorImages = selectedColor
  ? product?.images?.filter((img) => img.color === selectedColor)
  : product?.images;
  const image = colorImages?.find((img) => img.is_primary)?.image || colorImages?.[0]?.image
  || product?.images?.[0]?.image;

  const handleAddToCart = async () => {
    if (!selectedSize) return;
    setStatus('adding');
    try {
      await addItem(product.id, selectedSize, quantity, selectedColor);
      setStatus('added');
    } catch {
      setStatus('error');
    }
  };

  const handleBuyNow = async () => {
    if (!selectedSize) return;
    setStatus('adding');
    try {
      await addItem(product.id, selectedSize, quantity);
      navigate('/checkout');
    } catch {
      setStatus('error');
    }
  };

  if (loading) return <div className="min-h-screen bg-[var(--kd-bg)]" />;
  if (!product) return <div className="min-h-screen bg-[var(--kd-bg)] text-[var(--kd-text)] p-10">Product not found.</div>;
    const seoTitle = `${product.name} — ${product.brand} | Kladora`;
    const seoDescription = product.description
      ? product.description.slice(0, 155)
      : `Shop the ${product.brand} ${product.name} on Kladora for ${formatKsh(product.discount_price || product.price)}. Genuine styles, fast checkout, delivered across Kenya.`;
      const productJsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        brand: {
         "@type": "Brand",
        name: product.brand,
      },
      description: product.description || seoDescription,
      image: image ? [image] : undefined,
      offers: {
       "@type": "Offer",
       price: product.discount_price || product.price,
       priceCurrency: "KES",
       availability: product.sizes?.some((s) => s.stock_quantity > 0)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
     },
    };
  return (
    <div className="bg-[var(--kd-bg)] min-h-screen">  
    <SEO title={seoTitle} description={seoDescription} />
      <script type="application/ld+json">
        {JSON.stringify(productJsonLd)}
      </script>
      <Header />
      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        <div className="aspect-square bg-[var(--kd-surface)] rounded-2xl overflow-hidden">
          {image ? (
            <img src={image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-sm">No image</div>
          )}
        </div>

        <div>
          <p className="text-[var(--kd-muted)] text-sm mb-1">{product.brand}</p>
          <h1
            className="text-[var(--kd-text)] text-3xl font-bold mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {product.name}
          </h1>
          <p className="text-[var(--kd-accent)] text-2xl font-bold mb-6">
            {formatKsh(product.discount_price || product.price)}
          </p>

          {product.description && (
            <p className="text-[var(--kd-muted)] text-sm mb-6">{product.description}</p>
          )}

          {product.colors?.length > 0 && (
            <div className="mb-6">
             <p className="text-[var(--kd-text)] text-sm font-semibold mb-2">Color</p>
             <div className="flex flex-wrap gap-2">
               {product.colors.map((c) => (
                 <button
                   key={c.id}
                   onClick={() => setSelectedColor(c.id)}
                   title={c.name}
                   className={`w-8 h-8 rounded-full border-2 transition-colors ${
                     selectedColor === c.id ? 'border-[var(--kd-accent)]' : 'border-[var(--kd-border)]'}`}
                   style={{ backgroundColor: c.hex_code || '#ccc' }}
                 />
               ))}
             </div>
            </div>
          )}
          {product.sizes?.length > 0 && (
            <div className="mb-6">
              <p className="text-[var(--kd-text)] text-sm font-semibold mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                 
  <button
    key={s.id}
    onClick={() => setSelectedSize(s.id)}
    disabled={s.stock_quantity === 0}
    className={`px-4 py-2 rounded-full border text-sm transition-colors ${
      selectedSize === s.id
        ? 'bg-[var(--kd-accent)] text-[var(--kd-accent-text)] border-[var(--kd-accent)]'
        : 'border-[var(--kd-border)] text-[var(--kd-text)] hover:border-[var(--kd-accent)]'
    } ${s.stock_quantity === 0 ? 'opacity-30 cursor-not-allowed' : ''}`}
  >
    {s.size}
  </button>
))}
              </div>
            </div>
            )}
          <div className="flex gap-3">
  <a
    href={buildWhatsappLink(product, product.sizes?.find((s) => s.id === selectedSize)?.size || '')}
    target="_blank"
    rel="noopener noreferrer"
    className="flex-1 text-center border border-[var(--kd-accent)] text-[var(--kd-accent)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors"
  >
    Reserve via WhatsApp
  </a>
  <button
    onClick={handleBuyNow}
    disabled={!selectedSize || status === 'adding'}
    className="flex-1 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors"
  >
    Buy Now
  </button>
</div>

          {status === 'added' && <p className="text-xs text-[var(--kd-muted)] mt-3">Added to cart.</p>}
          {status === 'error' && <p className="text-xs text-red-500 mt-3">Something went wrong.</p>}
        </div>
      </div>
      <Footer />
    </div>
  );
}