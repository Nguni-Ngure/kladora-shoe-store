import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';



function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function MtumbaCollection() {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addMtumbaItem } = useCart();

  useEffect(() => {
    axios.get('/mtumba/')
      .then((res) => setShoes(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-[var(--kd-bg)] min-h-screen">
       <SEO
         title="Mtumba Collection | Kenya's Number One Quality Mtumba Shoe Store— Kladora"
         description="Quality Mtumba shoes at affordable prices. Every Mtumba pair is unique — once it's bought, it's gone. Reserve via WhatsApp or buy now on Kladora."
       />
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1
          className="text-[var(--kd-text)] text-3xl md:text-4xl font-bold uppercase mb-2"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Mtumba Collection
        </h1>
        <p className="text-[var(--kd-muted)] text-sm mb-8">
          Quality secondhand shoes — one of a kind, while stock lasts.
        </p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((k) => (
              <div key={k} className="aspect-square bg-[var(--kd-surface)] rounded-xl animate-pulse" />
            ))}
          </div>
        ) : shoes.length === 0 ? (
          <p className="text-[var(--kd-muted)]">No mtumba shoes available right now.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {shoes.map((shoe) => (
              <div key={shoe.id} className="bg-[var(--kd-surface)] rounded-xl p-4">
                <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-4">
                  {(shoe.images?.find((img) => img.is_primary)?.image || shoe.images?.[0]?.image) ? (
                   <img
                     src={shoe.images.find((img) => img.is_primary)?.image || shoe.images[0]?.image}
                     alt={shoe.name}
                     className="w-full h-full object-cover"
                     />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-xs">
                      No image
                    </div>
                  )}
                </div>
                <h2 className="text-[var(--kd-text)] font-semibold text-sm truncate">{shoe.name}</h2>
                <p className="text-[var(--kd-muted)] text-xs mb-2">{shoe.brand} · Size {shoe.size}</p>
                <p className="text-[var(--kd-accent)] font-bold text-sm mb-3">{formatKsh(shoe.price)}</p>
                <div className="flex gap-2 mt-3">
                  <Link
                     to={`/mtumba-shoe/${shoe.id}`}
                     className="flex-1 text-center border border-[var(--kd-accent)] text-[var(--kd-accent)] px-3 py-2 rounded-full text-xs font-semibold hover:bg-[var(--kd-accent)] hover:text-[var(--kd-accent-text)] transition-colors"
                  >
                    View Product
                  </Link>
                  <button
                     onClick={() => addMtumbaItem(shoe.id)}
                     disabled={shoe.is_sold}
                     className="flex-1 bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-3 py-2 rounded-full text-xs font-semibold hover:bg-[var(--kd-accent-hover)] transition-colors disabled:opacity-40"
                  >
                    Add to Cart
                  </button>
               </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}