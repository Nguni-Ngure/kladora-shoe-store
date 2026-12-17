import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';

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

export default function ChooseYourVibe() {
  const [products, setProducts] = useState([]);
  const [centerIndex, setCenterIndex] = useState(0);
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const navigate = useNavigate();

  const dragState = useRef({ isDown: false, startX: 0, startScroll: 0, moved: false });

  useEffect(() => {
    axios.get('/products/').then((res) => setProducts(res.data.slice(0, 8))).catch(() => {});
  }, []);

  const updateScales = () => {
    const container = containerRef.current;
    if (!container) return;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDist = Infinity;

    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      const itemCenter = el.offsetLeft + el.offsetWidth / 2;
      const dist = Math.abs(itemCenter - containerCenter);
      const maxDist = container.clientWidth / 2;
      const t = Math.min(dist / maxDist, 1);
      const scale = 1 - t * 0.45;
      const opacity = 1 - t * 0.55;
      el.style.transform = `scale(${scale})`;
      el.style.opacity = opacity;
      el.style.zIndex = Math.round((1 - t) * 100);

      if (dist < closestDist) {
        closestDist = dist;
        closestIndex = i;
      }
    });

    setCenterIndex(closestIndex);
  };

  useEffect(() => {
    updateScales();
  }, [products]);

  const scrollToIndex = (i) => {
    const container = containerRef.current;
    const el = itemRefs.current[i];
    if (!container || !el) return;
    const target = el.offsetLeft + el.offsetWidth / 2 - container.clientWidth / 2;
    container.scrollTo({ left: target, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const container = containerRef.current;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      startScroll: container.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const container = containerRef.current;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    container.scrollLeft = dragState.current.startScroll - dx;
    updateScales();
  };

  const endDrag = () => {
    if (!dragState.current.isDown) return;
    dragState.current.isDown = false;
    scrollToIndex(centerIndex);
  };

  const handleScroll = () => {
    updateScales();
  };

  const handleItemClick = (i, product) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    if (i === centerIndex) {
      navigate(`/product/${product.slug || product.id}`);
    } else {
      scrollToIndex(i);
    }
  };

  if (products.length === 0) return null;

  return (
    <section className="bg-[var(--kd-bg)] py-16 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-[var(--kd-text)] text-2xl md:text-3xl font-bold uppercase text-center mb-10"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Choose Your Vibe
        </h2>

        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={endDrag}
          onMouseLeave={endDrag}
          onScroll={handleScroll}
          className="flex items-center gap-6 overflow-x-auto px-[35%] cursor-grab active:cursor-grabbing select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product, i) => {
            const img = getImageUrl(product);
            return (
              <div
                key={product.id}
                ref={(el) => (itemRefs.current[i] = el)}
                onClick={() => handleItemClick(i, product)}
                className="shrink-0 w-84 bg-[var(--kd-surface)] rounded-xl p-3 transition-transform duration-150 ease-out"
              >
                <div className="aspect-square bg-[var(--kd-bg)] rounded-lg overflow-hidden mb-2 pointer-events-none">
                  {img ? (
                    <img src={img} alt={product.name} className="w-full h-full object-cover" draggable={false} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[var(--kd-muted)] text-xs">
                      No image
                    </div>
                  )}
                </div>
                <p className="text-[var(--kd-text)] text-xs font-semibold truncate pointer-events-none">{product.name}</p>
                <p className="text-[var(--kd-accent)] text-xs pointer-events-none">
                  {formatKsh(product.discount_price || product.price)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}