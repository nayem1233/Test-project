'use client';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice, totalItems } = useCart();
  const { user, token } = useAuth();
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !token) {
      router.push('/login');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await axios.post(
        'http://localhost:5000/api/orders',
        {
          products: items.map((i: any) => ({ productId: i.productId, quantity: i.quantity })),
          totalPrice,
          shippingAddress: address + ', Phone: ' + phone
        },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setMessage('Order placed successfully!');
      clearCart();
      setAddress('');
      setPhone('');
    } catch (error) {
      setMessage('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center p-8">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="text-gray-600 mb-4">Your cart is empty.</p>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart ({totalItems} items)</h1>
      {message && <p className="text-green-600 mb-4">{message}</p>}
      <div className="space-y-4">
        {items.map((item: any) => (
          <div key={item.productId} className="border p-4 rounded shadow flex items-center gap-4">
            {item.imageUrl && (
              <img src={item.imageUrl} alt={item.title} className="w-20 h-20 object-cover rounded" />
            )}
            <div className="flex-grow">
              <h2 className="font-bold">{item.title}</h2>
              <p className="text-gray-600">${item.price} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="px-2 py-1 border rounded hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-8 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="px-2 py-1 border rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <p className="font-bold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</p>
            <button
              onClick={() => removeFromCart(item.productId)}
              className="text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t pt-4">
        <p className="text-xl font-bold mb-4">Total: ${totalPrice.toFixed(2)}</p>
        <form onSubmit={handleCheckout} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            placeholder="Shipping Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
            >
              {loading ? 'Placing...' : 'Place Order'}
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="px-4 py-2 rounded border hover:bg-gray-100"
            >
              Clear Cart
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}