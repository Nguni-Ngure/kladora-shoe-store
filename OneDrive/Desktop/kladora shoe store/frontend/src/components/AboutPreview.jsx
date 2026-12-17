
import { Link } from 'react-router-dom';

export default function AboutPreview() {
  return (
    <section className="relative z-10 bg-black py-20 px-6 border-t border-white/10">
      <div className="max-w-3xl mx-auto text-center">
        <h2
          className="text-white text-3xl md:text-4xl font-bold tracking-wide mb-4"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Our Story
        </h2>
        <p className="text-gray-400 leading-relaxed mb-8">
          Kladora started with a simple idea — one platform for every shoe
          brand, so finding and buying the exact pair you want doesn't mean
          hunting across a dozen different stores.
        </p>
        <Link
          to="/about"
          className="inline-block border border-white/30 text-white px-6 py-3 rounded-full text-sm hover:border-white transition-colors"
        >
          Read the Full Story
        </Link>
      </div>
    </section>
  );
}