/**
 * Upload real logo image files (PNG/SVG, transparent background works
 * best) into frontend/public/brand-logos/, then list them here. Only
 * include logos for brands you actually stock — using a brand's logo
 * without carrying their products is a trademark risk.
 */
const BRAND_LOGOS = [
  { name: 'Adidas', src: '/brands/Adidas-logo.png' },
  { name: 'Asics', src: '/brands/Asics-logo.png' },
  { name: 'Chaco', src: '/brands/Chaco-logo.png' },
  { name: 'Clarks', src: '/brands/Clarks-logo.png' },
  { name: 'Converse', src: '/brands/Converse-logo.png' },
  { name: 'Keen', src: '/brands/Keen-logo.png' },
  { name: 'New Balance', src: '/brands/New Balance-logo.png' },
  { name: 'Nike', src: '/brands/Nike-logo.png' },
  { name: 'Puma', src: '/brands/Puma-logo.png' },
  { name: 'Reebok', src: '/brands/Reebok-logo.png' },
  { name: 'Timberland', src: '/brands/Timberland-logo.png' },
  { name: 'Under Armour', src: '/brands/Under Armour-logo.png' },
  { name: 'Vans', src: '/brands/Vans-logo.png' },
  { name: 'Fila', src: '/brands/Fila-logo.png' },
  { name: 'Saucony', src: '/brands/Saucony-logo.png' },
  { name: 'K-swiss', src: '/brands/K-swiss-logo.png' },
];

export default function TrustedBrands() {
  if (BRAND_LOGOS.length === 0) {
    return (
      <section className="bg-[var(--kd-bg)] py-12 px-6 border-y border-[var(--kd-border)]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-[var(--kd-muted)] text-sm tracking-widest uppercase">
            Brands Available In Our Shop
          </h2>
          <p className="text-[var(--kd-muted)] text-xs mt-2">
            Add logo files to public/brand-logos/ and list them in TrustedBrands.jsx
          </p>
        </div>
      </section>
    );
  }

  // Duplicate the list once so the marquee loop is seamless (translateX -50%)
  const looped = [...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section className="bg-[var(--kd-bg)] py-10 border-y border-[var(--kd-border)] overflow-hidden">
      <h2 className="text-center text-[var(--kd-muted)] text-sm tracking-widest uppercase mb-8">
        Brands Available In Our Shop
      </h2>
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max kd-marquee-track">
          {looped.map((brand, i) => (
            <div key={i} className="flex items-center justify-center px-10 shrink-0">
              <img
                src={brand.src}
                alt={brand.name}
                className="h-14 md:h-18 object-contain opacity-70 grayscale"
              />
            </div>
          ))}
        </div>
      </div>
      <p className="text-[var(--kd-muted)] text-xs text-center mt-4 px-6">
        We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with any brands mentioned on this page. All product and company names are registered trademarks of their respective owners.
      </p>
    </section>
  );
}