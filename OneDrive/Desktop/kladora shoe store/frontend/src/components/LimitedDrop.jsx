import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';
import limitedDropBg from "../assets/limited-drop-bg.png";

function getImageUrl(product) {
  if (!product.images || product.images.length === 0) return null;
  return product.images.find((img) => img.is_primary)?.image || product.images[0].image;
}



function useCountdown(target) {
  const [remaining, setRemaining] = useState(target - Date.now());
  useEffect(() => {
    const id = setInterval(() => setRemaining(target - Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  const clamped = Math.max(0, remaining);
  const days = Math.floor(clamped / 86400000);
  const hours = Math.floor((clamped % 86400000) / 3600000);
  const mins = Math.floor((clamped % 3600000) / 60000);
  return { days, hours, mins };
}

export default function LimitedDrop() {
  const [product, setProduct] = useState(null);
  const dropEnd = product?.drop_ends_at ? new Date(product.drop_ends_at) : null;
  const { days, hours, mins } = useCountdown(dropEnd || new Date());

useEffect(() => {
  axios
    .get('/products/')
    .then((res) => {
      const featured = res.data.results.find((p) => p.is_featured_drop);
      setProduct(featured || null);
    })
    .catch(() => {});
}, []);

  if (!product) return null;
  const img = getImageUrl(product);

  return (
    <section
       className="py-16 px-6 bg-cover bg-center bg-no-repeat"
       style={{
       backgroundImage: `url(${limitedDropBg})`,
       }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-[var(--kd-accent)] font-bold tracking-widest text-sm uppercase mb-2">Limited Drop</p>
          <h2
            className="text-[var(--kd-text)] text-3xl md:text-4xl font-black uppercase mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {product.name}
          </h2>
        
          {product.drop_description && (
            <p className="text-[var(--kd-muted)] mb-6"> {product.drop_description}</p>
          )}

          <p className="text-[var(--kd-muted)] text-xs uppercase tracking-widest mb-2">Drop Ends In</p>
          <div className="flex gap-4 mb-6">
            {[{ label: 'Days', value: days }, { label: 'Hours', value: hours }, { label: 'Min', value: mins }].map((t) => (
              <div key={t.label} className="text-center">
                <div className="w-16 h-16 rounded-lg bg-[var(--kd-bg)] border border-[var(--kd-border)] flex items-center justify-center text-[var(--kd-text)] text-2xl font-bold">
                  {String(t.value).padStart(2, '0')}
                </div>
                <p className="text-[var(--kd-muted)] text-xs mt-1">{t.label}</p>
              </div>
            ))}
          </div>

          <Link
            to={`/shop?product=${product.slug || product.id}`}
            className="inline-block bg-[var(--kd-accent)] text-[var(--kd-accent-text)] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[var(--kd-accent-hover)] transition-colors"
          >
            Grab Yours Now
          </Link>
        </div>

        <div className="w-full max-w-md aspect-square mx-auto bg-[var(--kd-bg)] rounded-2xl overflow-hidden">
          {img ? (
            <img src={img} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-sm">
              No image
            </div>
          )}
        </div>
      </div>
    </section>
  );
}