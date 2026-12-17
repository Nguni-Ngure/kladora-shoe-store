import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, updateItem, removeItem } = useCart();

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.items.map((item) => (
  <div key={item.id} className="flex justify-between items-center border-b border-gray-700 pb-4">
    <div>
      <p className="font-semibold">
        {item.mtumba_shoe ? item.mtumba_shoe.name : item.product.name}
      </p>
      <p className="text-sm text-gray-400">
        {item.mtumba_shoe
          ? `Mtumba · Size ${item.mtumba_shoe.size}`
          : `Size: ${item.size.size}`}
      </p>
      {!item.mtumba_shoe && (
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => updateItem(item.id, Number(e.target.value))}
          className="w-16 bg-gray-800 mt-2 px-2 py-1 rounded"
        />
      )}
    </div>
    <div className="text-right">
      <p>KSh {item.subtotal}</p>
      <button onClick={() => removeItem(item.id)} className="text-red-400 text-sm mt-2">Remove</button>
    </div>
  </div>
))}
          <div className="text-right text-xl font-bold mt-6">Total: KSh {cart.total_price}</div>
          <Link to="/checkout" className="block text-center bg-white text-black py-3 rounded mt-4 font-semibold">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
}