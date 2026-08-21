'use client';
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

interface OrderFormProps {
  productId: string;
  price: number;
  onClose: () => void;
}

export default function OrderForm({ productId, price, onClose }: OrderFormProps) {
  const { user, token } = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  if (!user || !token) {
    router.push('/login');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await axios.post(
        'http://localhost:5000/api/orders',
        {
          products: [{ productId, quantity }],
          totalPrice: price * quantity,
          shippingAddress: address + ', Phone: ' + phone
        },
        { headers: { Authorization: 'Bearer ' + token } }
      );
      setMessage('Order placed successfully!');
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setMessage('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 p-3 rounded border mt-3">
      {message && (
        <p className={message.startsWith('Order') ? 'text-green-600 mb-2' : 'text-red-600 mb-2'}>
          {message}
        </p>
      )}
      <input
        className="w-full p-2 mb-2 border rounded"
        type="number"
        min="1"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
      />
      <input
        className="w-full p-2 mb-2 border rounded"
        placeholder="Shipping Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        required
      />
      <input
        className="w-full p-2 mb-2 border rounded"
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
          onClick={onClose}
          className="px-4 py-2 rounded border hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}