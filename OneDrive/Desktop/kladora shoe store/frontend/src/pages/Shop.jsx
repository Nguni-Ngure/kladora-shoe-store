import { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useCart } from '../context/CartContext';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const { addItem } = useCart();

  useEffect(() => {
    axios.get('/products/').then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-8">Shop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
  <div key={product.id} className="bg-gray-900 rounded p-4">
    {product.images && product.images.length > 0 && (
      <img
        src={product.images.find(img => img.is_primary)?.image || product.images[0].image}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-4"
      />
    )}
    <h2 className="font-semibold text-lg">{product.name}</h2>
    <p className="text-gray-400 text-sm mb-2">{product.brand}</p>
    <p className="mb-2">KSh {product.discount_price || product.price}</p>
    {product.sizes.length > 0 && (
      <button
        onClick={() => addItem(product.id, product.sizes[0].id, 1)}
        className="bg-white text-black px-4 py-2 rounded text-sm font-semibold"
      >
        Add to Cart
      </button>
    )}
  </div>
))}
      </div>
      {products.length === 0 && <p className="text-gray-400">No products found.</p>}
    </div>
  );
}