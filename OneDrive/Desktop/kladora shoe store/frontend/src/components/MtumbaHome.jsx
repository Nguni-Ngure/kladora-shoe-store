import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from '../api/axios';


function formatKsh(amount) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function MtumbaHome() {
  const [shoes, setShoes] = useState([]);
  const { addMtumbaItem } = useCart();
  

  useEffect(() => {
    axios.get('/mtumba/').then((res) => setShoes(res.data.slice(0, 4))).catch(() => {});
  }, []);

  if (shoes.length === 0) return null;

  return (
    <section className="bg-[var(--kd-bg)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-8">
          <h2
            className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Mtumba Collection
          </h2>
          <Link to="/mtumba" className="text-[var(--kd-accent)] text-sm hover:underline">
            Explore More →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {shoes.map((shoe) => (
            <div key={shoe.id} className="bg-[var(--kd-surface)] rounded-xl p-3">
              <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-2">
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
              <p className="text-[var(--kd-text)] text-sm font-semibold truncate">{shoe.name}</p>
              <p className="text-[var(--kd-muted)] text-xs mb-1">{shoe.brand} · Size {shoe.size}</p>
              <p className="text-[var(--kd-accent)] text-sm font-bold">{formatKsh(shoe.price)}</p>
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
      </div>
    </section>
  );
}