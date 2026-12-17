import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';


function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function buildWhatsappLink(shoe) {
  const message = `Hi Kladora, I'd like to buy this mtumba shoe: ${shoe.name} (${shoe.brand}, size ${shoe.size}) — ${formatKsh(shoe.price)}. Is it still available?`;
  return `https://wa.me/254117407224?text=${encodeURIComponent(message)}`;
}

export default function MtumbaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addMtumbaItem } = useCart();
  const [shoe, setShoe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    axios.get(`/mtumba/${id}/`)
      .then((res) => setShoe(res.data))
      .catch(() => setShoe(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBuyNow = async () => {
    setStatus('adding');
    try {
      await addMtumbaItem(shoe.id);
      navigate('/checkout');
    } catch {
      setStatus('error');
    }
  };

  if (loading) return <div className="min-h-screen bg-[var(--kd-bg)]" />;
  if (!shoe) return <div className="min-h-screen bg-[var(--kd-bg)] text-[var(--kd-text)] p-10">Shoe not found.</div>;
  const seoTitle = shoe.is_sold
  ? `${shoe.name} — ${shoe.brand} (Sold) | Mtumba Kladora`
  : `${shoe.name} — ${shoe.brand}, Size ${shoe.size} | Mtumba Kladora`;
  const seoDescription = shoe.is_sold
  ? `This ${shoe.brand} ${shoe.name} has been sold. Browse more one-of-a-kind Mtumba finds on Kladora.`
  : `One-of-a-kind ${shoe.brand} ${shoe.name}, size ${shoe.size}, for ${formatKsh(shoe.price)}. Reserve via WhatsApp before it's gone — only on Kladora.`;
  const image = shoe.images?.find((img) => img.is_primary)?.image || shoe.images?.[0]?.image;

  return (
    <div className="bg-[var(--kd-bg)] min-h-screen">
    <SEO title={seoTitle} description={seoDescription} />
      <Header />
      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        <div className="aspect-square bg-[var(--kd-surface)] rounded-2xl overflow-hidden">
          {image ? (
            <img src={image} alt={shoe.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-sm">No image</div>
          )}
        </div>

        <div>
          <p className="text-[var(--kd-muted)] text-sm mb-1">{shoe.brand} · Size {shoe.size}</p>
          <h1
            className="text-[var(--kd-text)] text-3xl font-bold mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {shoe.name}
          </h1>
          <p className="text-[var(--kd-accent)] text-2xl font-bold mb-3">{formatKsh(shoe.price)}</p>

          <p className={`text-sm font-semibold mb-6 ${shoe.is_sold ? 'text-red-500' : 'text-green-600'}`}>
            {shoe.is_sold ? 'Sold' : 'Available'}
          </p>

          <div className="flex gap-3">
            <a
              href={buildWhatsappLink(shoe)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center border border-[var(--kd-accent)] text-[var(--kd-accent)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors"
            >
              Reserve via WhatsApp
            </a>
            <button
              onClick={handleBuyNow}
              disabled={shoe.is_sold || status === 'adding'}
              className="flex-1 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors disabled:opacity-40"
            >
              {shoe.is_sold ? 'Sold' : 'Buy Now'}
            </button>
          </div>

          {status === 'error' && <p className="text-xs text-red-500 mt-3">Something went wrong.</p>}
        </div>
      </div>
      <Footer />
    </div>
  );
}