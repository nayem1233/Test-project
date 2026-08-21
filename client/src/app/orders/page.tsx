'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MyOrdersPage() {
  const { user, token } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !token) {
      router.push('/login');
      return;
    }
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders/my-orders', {
          headers: { Authorization: 'Bearer ' + token }
        });
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, token, router]);

  if (loading) return <p className="text-center p-8">Loading...</p>;

  if (orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center p-8">
        <h1 className="text-2xl font-bold mb-4">My Orders</h1>
        <p className="text-gray-600 mb-4">You have no orders yet.</p>
        <Link href="/" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order: any) => (
          <div key={order._id} className="border p-4 rounded shadow">
            <div className="flex justify-between items-center mb-2">
              <p className="font-bold">Order #{order._id.slice(-6)}</p>
              <span className={`px-2 py-1 rounded text-sm ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {order.status}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-2">
              {new Date(order.createdAt).toLocaleDateString()} - {order.shippingAddress}
            </p>
            <div className="space-y-1 mb-2">
              {order.products.map((p: any, idx: number) => (
                <p key={idx} className="text-sm">
                  {p.productId?.title || 'Product'} x {p.quantity}
                </p>
              ))}
            </div>
            <p className="font-bold">Total: ${order.totalPrice.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}